import { Component } from '@angular/core';
import { ProductServicesService } from '../../../services/product-services.service';
import { BrowserModule } from "@angular/platform-browser";


@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrl: './view-products.component.css',
})
export class ViewProductsComponent {
  constructor(private productService: ProductServicesService) {}
  products: any;
  ngOnInit() {
    this.productService.getProducts().subscribe((e) => {
      this.products = e;
    });
  }
}
