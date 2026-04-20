import { Component } from '@angular/core';
import { ProductServicesService } from '../../../services/product-services.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userviewproducts',
  templateUrl: './userviewproducts.component.html',
  styleUrl: './userviewproducts.component.css',
})
export class UserviewproductsComponent {
  constructor(private s: ProductServicesService,private get:Router) {}
  products: any;
  ngOnInit() {
    this.s.getProducts().subscribe((res) => {
      this.products = res;
    });
  }
  openDetails(pid:any){
    this.get.navigateByUrl("/user/details/"+pid)
  }
}
