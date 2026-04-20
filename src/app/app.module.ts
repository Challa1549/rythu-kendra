import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {
  BaseChartDirective,
  provideCharts,
  withDefaultRegisterables,
} from 'ng2-charts';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeroComponent } from './components/hero/hero.component';
import { LoginComponent } from './components/login/login.component';
import { UserhomeComponent } from './components/user/userhome/userhome.component';
import { UserdashboardComponent } from './components/user/userdashboard/userdashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AdmindashboardComponent } from './components/admin/admindashboard/admindashboard.component';
import { AdminhomeComponent } from './components/admin/adminhome/adminhome.component';
import { UserviewproductsComponent } from './components/user/userviewproducts/userviewproducts.component';
import { UserproductdetailsComponent } from './components/user/userproductdetails/userproductdetails.component';
import { UsercartComponent } from './components/user/usercart/usercart.component';
import { UserodersComponent } from './components/user/useroders/useroders.component';
import { UserwishlistComponent } from './components/user/userwishlist/userwishlist.component';
import { ProductsComponent } from './components/admin/products/products.component';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AddProductsComponent } from './components/admin/add-products/add-products.component';
import { ViewProductsComponent } from './components/admin/view-products/view-products.component';
import { ViewOrdersComponent } from './components/admin/view-orders/view-orders.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';

@NgModule({
  declarations: [
    AppComponent,
    HeroComponent,
    LoginComponent,
    UserhomeComponent,
    UserdashboardComponent,
    AdmindashboardComponent,
    AdminhomeComponent,
    UserviewproductsComponent,
    UserproductdetailsComponent,
    UsercartComponent,
    UserodersComponent,
    UserwishlistComponent,
    ProductsComponent,
    AddProductsComponent,
    ViewProductsComponent,
    ProductsComponent,
    ViewOrdersComponent,
    ManageProductsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule,
    CommonModule,
    ReactiveFormsModule,
    BaseChartDirective,
  ],
  providers: [provideCharts(withDefaultRegisterables())],
  bootstrap: [AppComponent],
})
export class AppModule {}
