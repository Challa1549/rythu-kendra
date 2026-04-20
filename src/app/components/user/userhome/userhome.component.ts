import { Component } from '@angular/core';
import { ProductServicesService } from '../../../services/product-services.service';
import { OrdersService } from '../../../services/orders.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-userhome',
  templateUrl: './userhome.component.html',
  styleUrl: './userhome.component.css',
})
export class UserhomeComponent {
  constructor(
    private product: ProductServicesService,
    private order: OrdersService,
    private cart: CartService,
  ) {}
  username: any = localStorage.getItem('userLoggedIn');
  products: any = [];
  clen: any;
  oLength: any;
  ngOnInit() {
    this.product.getProducts().subscribe((e: any) => {
      this.products = e;
    });
    this.clen = this.cart.getCartLength(localStorage.getItem('userLoggedIn'));
    this.oLength = this.order.getOrderLength(
      localStorage.getItem('userLoggedIn'),
    );
  }
}
