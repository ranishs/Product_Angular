import { Routes } from '@angular/router';
import { Login } from './common/login/login';
import { Listproduct } from './product/listproduct/listproduct';
import { Addproduct } from './product/addproduct/addproduct';


export const routes: Routes = [
{path: '', redirectTo: '/getallprod', pathMatch: 'full'},
{path: 'login', component: Login},
{path:'getallprod', component: Listproduct},
{path:'addproduct', component: Addproduct},

];


