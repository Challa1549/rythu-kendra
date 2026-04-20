import { Component } from '@angular/core';
import { CartService } from '../../../services/cart.service';
import { OrdersService } from '../../../services/orders.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ProductServicesService } from '../../../services/product-services.service';

@Component({
  selector: 'app-usercart',
  templateUrl: './usercart.component.html',
  styleUrl: './usercart.component.css',
})
export class UsercartComponent {
  constructor(
    private cart: CartService,
    private orderService: OrdersService,
    private router: Router,
    private pro: ProductServicesService,
  ) {}
  cartItems: any[] = [];
  product: any;
  ngOnInit() {
    this.cart
      .getCartByUsername(localStorage.getItem('userLoggedIn'))
      .subscribe((e) => {
        this.cartItems = e;
      });
  }
  email: any;
  quantity: any;
  phone: any;
  address: any;
  order: any;
  result: any;
  username: any;
  placeOrder() {
    this.order = {
      ...this.product,
      username: localStorage.getItem('userLoggedIn'),
      address: this.address,
      phone: this.phone,
      email: this.email,
      qty: this.quantity,
    };
    this.result = this.orderService.orderNow(this.order);

    Swal.fire({
      icon: 'success',
      title: 'Order Placed',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.router.navigateByUrl('/user/orders');
    this.cart.removeCartItem(
      this.product.id,
      (this.username = localStorage.getItem('userLoggedIn')),
    );
  }
  selectProduct(obj: any) {
    this.product = obj;
  }
  deleteProduct(obj: any) {
    this.result = this.cart.removeCartItem(
      obj.id,
      (this.username = localStorage.getItem('userLoggedIn')),
    );
    Swal.fire({
      icon: 'success',
      title: 'Item Removed',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.cart
      .getCartByUsername(localStorage.getItem('userLoggedIn'))
      .subscribe((e) => {
        this.cartItems = e;
      });
  }
}
