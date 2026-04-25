// General Imports
import { ChangeDetectionStrategy, Component, OnInit, WritableSignal, signal, inject, model, ViewChild, ElementRef, TemplateRef, viewChild, AfterViewInit } from '@angular/core';
import { CommonModule, DatePipe, Location } from '@angular/common';
//User Compoment Import
import { Productservice } from '../../../service/productservice';
import { Addproduct } from '../../../product/addproduct/addproduct';
// Mat Components Imports
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,

} from '@angular/material/dialog';
import {MatBadgeModule} from '@angular/material/badge';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';

// Form Imports
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { MatSort, Sort, MatSortHeader } from '@angular/material/sort';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { ProductElement } from '../../model/fields.model';



//This to define the HTML Component Properties
interface Fields {

  type: string;
  name: string;
  label: string
  value: string;
  required: boolean;
  showinListScreen:boolean;
  showinEditScreen:boolean;
  options?: string[];    // This is for  string array to provide multiple options.
}

@Component({
  selector: 'app-listproduct',
  imports: [MatIconModule, MatFormFieldModule, MatTableModule, MatButtonModule, MatDialogContent, MatDialogActions, MatInput, MatPaginatorModule,MatBadgeModule,
    CommonModule, FormsModule, ReactiveFormsModule, MatSortHeader, MatSort],
  providers: [
    DatePipe],
  templateUrl: './genericlist.html',
  styleUrl: './genericlist.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class Genericlist implements OnInit, AfterViewInit {


  @ViewChild('dialogRef') dialogReference!: TemplateRef<any>;
  @ViewChild('dialogUpdateConfirmation') dialogUpdateConfirmation!: TemplateRef<any>;
  @ViewChild('dialogDeleteConfirmation') dialogDeleteConfirmation!: TemplateRef<any>;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  
  _fieldvalues: ProductElement[] = [];
  tabledatasource = new MatTableDataSource(this._fieldvalues);
  
  _formgroup: FormGroup = new FormGroup({});

  fieldstoUpdate: any = null;
  fieldstoDelete: number = 0;
  //Sorting Variable
  _liveAnnouncer = inject(LiveAnnouncer);
  //Dialog Declartions

  //fieldid: number = 0;
  // productname: string = '';
  // productdesc: string = '';
  // sellingprice: number = 0;
  // buyingprice: number = 0;
  // qty: number = 0;
  // expiredate: Date = new Date();

  dialog = inject(MatDialog);
  isLoading: WritableSignal<boolean> = signal(false);
  displayedColumns: string[] = ['prodid', 'prodName', 'sellingPrice', 'buyingPrice', 'expDate', 'Edit'];  // This is Column Name and Match with properties
  columnsToDisplay: string[] = [];
  //Define the Fields
  listfields: Fields[] = [];
 
  constructor(private _productService: Productservice,
    private location: Location, private formbuilder: FormBuilder,
    private datePipe: DatePipe

  ) {
    
  }

  ngOnInit(): void {
    this.getallfields();
    //This is to Create Dialog Box with FORM GROUP
   // this.createform();

    
    this._productService.$isProductUpdated.subscribe({
      next: (isUpdated) => {
        if (isUpdated) {
          this.listAllproducts();

        }
      },
      complete: () => {
        this._productService.setUpdatedProduct(false);
      }

    })
  }

  ngAfterViewInit(): void {
    //this.productdataSource.paginator = this.paginator;  
  }
//Get the Field list
  getallfields() {
    return this._productService.getFieldList('Product').subscribe({
      next: (fieldlist) => {
        console.log(fieldlist);
        this.listfields = fieldlist;

      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        this.createListHeader();
        this.listAllproducts();
        this.createform();
      }
    
    });
  }

// Define List of Headers to be Display in TOP 

  createListHeader() {
    
    const group: Record<string, any> = {};
    this.listfields.forEach((field) => {
     if (field.showinListScreen === true ) {
      this.columnsToDisplay.push(field.name);
     }
    });

    this.columnsToDisplay.push('Edit');
    console.log(this.columnsToDisplay);
  }

  listAllproducts() {
    return this._productService.getAllProduct().subscribe({
      next: (products) => {
        console.log(products);
        this._fieldvalues = products;

      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log("Complete");
        this.fieldToArrayForMatTbl();
        
        this.isLoading.set(true);
       
      }

    });
  }

  fieldToArrayForMatTbl() {
    let itemarray: any[] = [];
    this._fieldvalues.forEach((fielditems: any) => {
      let item: any = {};

      // Define what are the DATA Fields Loaded into Array to Show in the Table List, This Field is NOT Neccessary to  Match with  function  'CreateListHeader'
      this.listfields.forEach((field) => {
        
          item[field.name] = fielditems[field.name];
       
      });

      item['BadgeHHidden'] = true;    
      if (fielditems['qty'] <= 5) {   // Sanku Told this way
            item['BadgeHHidden'] = false;
        } 

      item['Edit'] = true;
      //this.productdataSource.push(item);
      itemarray.push(item);

    });
    this.tabledatasource = new MatTableDataSource(itemarray);
    setTimeout(() => {
      this.tabledatasource.paginator = this.paginator;
      this.tabledatasource.sort = this.sort;
    });


  }

   applyFilter(event: Event) {

    const filterValue = (event.target as HTMLInputElement).value;

     this.tabledatasource.filter = filterValue.trim().toLowerCase();
  }

  // Dialog Sections

  createform() {
    const group: Record<string, any> = {};
    this._formgroup = new FormGroup(group);

    // Define what are the DATA Fields Loaded into UPDATE FORM  to Show , This Field should be Match with  function ' CreateListHeader'
    //Get the Dynamic Fields and create a group
    this.listfields.forEach((field) => {
        if (field.showinEditScreen === true ) {
      group[field.name] = [field.value];
        }
    });

    //Return Product informations to update thru API
    // group['proucttoupdate'] = [this.fieldstoUpdate];

    // Adding field Groups to the Form Group
    this._formgroup = this.formbuilder.group(group);


  }
  //List Product
  sortData(sortstate: any) {

    if (sortstate.direction) {
      // Implementation for sorting data
      this._liveAnnouncer.announce('Sorted ${sortstate.direction} ending');
    }
    else {
      this._liveAnnouncer.announce('Sorting Clear');
    }
  }


  //  Add New Product
  addProduct() {
    // Implementation for adding a new product

    this.dialog.open(Addproduct, { data: {} });
    // this.dialog.open(this.adddialogReference, {      data: {}    });
  }


  //Update Related Methods
  openUpdateDialog(prodid: number) {
    this.getProduct(prodid);
  }

  getProduct(prodid: number) {
    return this._productService.getAProduct(prodid).subscribe({
      next: (producttoupdate) => {
        console.log(producttoupdate);
        this.fieldstoUpdate = producttoupdate;

      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log("Complete");
        this.isLoading.set(true);
        this._formgroup.patchValue({
          prodid: this.fieldstoUpdate?.prodid,
          prodName: this.fieldstoUpdate?.prodName,
          buyingPrice: this.fieldstoUpdate?.buyingPrice,
          sellingPrice: this.fieldstoUpdate?.sellingPrice,
          qty: this.fieldstoUpdate?.qty,
          expDate: this.datePipe.transform(this.fieldstoUpdate?.expDate, 'yyyy-MM-dd')
        })
        this.dialog.open(this.dialogReference, {
          data: {}
        });
      }
    });
  }

  onCancelClick(): void {
    this.dialog.closeAll();
  }


  productupdate(): void {

    let params = {
      prodid: this._formgroup.value.prodid,
      prodName: this._formgroup.value.prodName,
      buyingPrice: this._formgroup.value.buyingPrice,
      sellingPrice: this._formgroup.value.sellingPrice,
      qty: this._formgroup.value.qty,
      expDate: this._formgroup.value.expDate
    }

    this._productService.updateProduct(params).subscribe({
      next: (response) => {
        console.log("Product updated successfully: ", response);
        // this.listAllproducts();
      },

      error: (error) => {
        console.log(error);
        this._productService.setUpdatedProduct(true);

        this.onCancelClick();
      },
      complete: () => {
        console.log("Product Updation Complete");
        this._productService.setUpdatedProduct(true);

        this.onCancelClick();
      }
    })


  }


  //Delete Section

  openDeleteDialog(prodid: number) {
    //Get the User confirmation on Dialog
    this.fieldstoDelete = prodid;
    this.dialog.open(this.dialogDeleteConfirmation, {
      data: {}
    });
  }

  productDelete(): void {
    console.log("Deleting product with ID: " + this.fieldstoDelete);
    //this.prodidtobedelete = 0 //to debug make it as 0
    this._productService.deleteProduct(this.fieldstoDelete).subscribe({
      next: (response) => {
        console.log("Product deleted successfully: ", response);
      },
      error: (error) => {
        console.error("Error deleting product: ", error);

        this.onCancelClick();
      },
      complete: () => {
        console.log("Product deletion complete");
        this._productService.setUpdatedProduct(true);
        this.onCancelClick();
      }
    });
  }

  backClicked(): void {
    this.location.back(); //
  }
}

