import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';
import { LoginComponent } from './components/login/login.component';
import { UserdashboardComponent } from './components/user/userdashboard/userdashboard.component';
import { UserhomeComponent } from './components/user/userhome/userhome.component';
import { AdmindashboardComponent } from './components/admin/admindashboard/admindashboard.component';
import { UserviewproductsComponent } from './components/user/userviewproducts/userviewproducts.component';
import { UserproductdetailsComponent } from './components/user/userproductdetails/userproductdetails.component';
import { UserodersComponent } from './components/user/useroders/useroders.component';
import { UserwishlistComponent } from './components/user/userwishlist/userwishlist.component';
import { UsercartComponent } from './components/user/usercart/usercart.component';
import { ViewProductsComponent } from './components/admin/view-products/view-products.component';
import { AddProductsComponent } from './components/admin/add-products/add-products.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';
import { ViewOrdersComponent } from './components/admin/view-orders/view-orders.component';
import { AdminhomeComponent } from './components/admin/adminhome/adminhome.component';
import { ProductsComponent } from './components/admin/products/products.component';

const routes: Routes = [
  { path: '', component: HeroComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'user',
    component: UserdashboardComponent,
    children: [
      { path: '', component: UserhomeComponent },
      { path: 'products', component: UserviewproductsComponent },
      { path: 'details/:pid', component: UserproductdetailsComponent },
      { path: 'orders', component: UserodersComponent },
      { path: 'wishlist', component: UserwishlistComponent },
      { path: 'cart', component: UsercartComponent },
    ],
  },
  {
    path: 'admin',
    component: AdmindashboardComponent,
    children: [
      { path: '', component: AdminhomeComponent },
      {
        path: 'products',
        component: ProductsComponent,
        children: [
          { path: 'view', component: ViewProductsComponent },
          { path: 'add', component: AddProductsComponent },
          { path: 'manage', component: ManageProductsComponent },
        ],
      },
      { path: 'orders', component: ViewOrdersComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
