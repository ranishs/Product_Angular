
import { ChangeDetectionStrategy, Component, OnInit, WritableSignal, signal, inject, model, ViewChild, ElementRef, TemplateRef, Signal } from '@angular/core';
import { CommonModule, DatePipe, Location } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
// Mat Components Imports
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,

} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
// Form Imports
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { constructorChecks } from '@angular/cdk/schematics';
import { Productservice } from '../../service/productservice';

//This to define the HTML Component Properties
interface Fields {

  type: string;
  name: string;
  label: string
  value: string;
  required: boolean;
  options?: string[];    // This is for  string array to provide multiple options.
}



@Component({
  selector: 'app-addproduct',
  imports: [MatIconModule, MatFormFieldModule, MatTableModule, MatButtonModule, MatDialogContent, MatDialogActions,
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatIconModule,
    CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './addproduct.html',
  providers: [provideNativeDateAdapter()],
  styleUrl: './addproduct.css',
})




export class Addproduct implements OnInit {

  NewProductForm: FormGroup = new FormGroup({});
  isformloaded: WritableSignal<boolean> = signal(false);
  // This Variable declared to test it

  prodName: string = '';
  prodDesc: string = '';
  buyingPrice: number = 0;
  sellingPrice: number = 0;

  qty: number = 0;
  expDate: Date = new Date();

  dialog = inject(MatDialog);

  constructor(private _productService: Productservice, private _formbuilder: FormBuilder,) { };
  producttoadd: any = null;
  //Define the Fields
  prodfields: Fields[] = [


    { type: 'text', name: 'prodName', label: 'Product Name', value: '', required: true },
    { type: 'number', name: 'sellingPrice', label: 'Selling Price', value: '', required: true },
    { type: 'number', name: 'buyingPrice', label: 'Buying Price', value: '', required: true },
    { type: 'number', name: 'qty', label: 'Quantity', value: '', required: true },
    { type: 'date', name: 'expDate', label: 'Expire Date', value: '', required: true },

  ];





  ngOnInit() {

    this.createform();
   
  }


  createform() {
    const group: Record<string, any> = {};

    //Get the Dynamic Fields and create a group
    this.prodfields.forEach((field) => {
      group[field.name] = [field.value, field.required ? Validators.required : []];

    });

    //    this.NewProductForm = new FormGroup(group);
    // Adding field Groups to the Form Group
    // In component.ts
    this.NewProductForm = this._formbuilder.group(group);
    this.isformloaded.set(true);
    // console.log("Form Created: ", group);  
  }



  public addProduct(): void {


    let params = {

      prodName: this.NewProductForm.value.prodName,
      buyingPrice: this.NewProductForm.value.buyingPrice,
      sellingPrice: this.NewProductForm.value.sellingPrice,
      qty: this.NewProductForm.value.qty,
      expDate: this.NewProductForm.value.expDate
    }

    this._productService.createProduct(params).subscribe({
      next: (response) => {
        console.log("Product created successfully: ", response);
      },

      error: (error) => {
        console.log(error);
        alert("Error creating product, Please try after sometime");
        this.onCancelClick();
      },
      complete: () => {
        console.log("Product Creation Complete");
        this._productService.setUpdatedProduct(true);
        this.onCancelClick();

      }
    })


  }


  onCancelClick(): void {
    this.dialog.closeAll();
  }
}
