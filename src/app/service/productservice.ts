import { Injectable,inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { delay, Observable, of, Subject, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export  class Productservice {
  readonly httpClient = inject(HttpClient);
 
// http://localhost:5065/api/productsAPI/GetAllProduct

  public $isProductUpdated: Subject<boolean> = new Subject<boolean>();
  setUpdatedProduct(isUpdatedOrNot: boolean) {
    this.$isProductUpdated.next(isUpdatedOrNot);
  }

   //httpOptions = { headers: new HttpHeaders ( { 'Content-Type': 'application/json' } )};
  getAProduct(prodid: number): Observable<any> {
    return this.httpClient.get( `/GetAProduct/${prodid}` );
  }
  
  getAllProduct(): Observable<any> {
    return this.httpClient.get( `/GetAllProduct` );
  }
  
  createProduct(product: any): Observable<any> {
    return this.httpClient.post( `/CreateProduct` , product );
  }

  updateProduct(param: any): Observable<any> {
    return this.httpClient.post( `/UpdateProduct`, param );
  }

  deleteProduct(id: number): Observable<any> {
    return this.httpClient.delete( `/DeleteProduct/${id}` );
  }
 getFieldList(fieldname: string): Observable<any> {
    return this.httpClient.get( `/GetFieldList/${fieldname}` );
  }
    
}
