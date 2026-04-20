import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { OrdersService } from '../../../services/orders.service';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrl: './userdashboard.component.css',
})
export class UserdashboardComponent {
  username: any;
  constructor(
    private rs: Router,
    private cart: CartService,
    private wish: WishlistService,
    private order: OrdersService,
  ) {}
  logoutuser() {
    localStorage.removeItem('userLoggedIn');
    this.rs.navigateByUrl('/');
  } 
  ngOnInit() {
    if (localStorage.getItem('userLoggedIn')) {
      this.username = localStorage.getItem('userLoggedIn');
    } else {
      localStorage.removeItem('userLoggedIn');
      this.rs.navigateByUrl('/');
    }
  }
  len: any;
  lengths: any;
  oLength: any;
  ngDoCheck() {
    this.len = this.cart.getCartLength(localStorage.getItem('userLoggedIn'));
    this.lengths = this.wish.getWishLength(localStorage.getItem('userLoggedIn'));
    this.oLength = this.order.getOrderLength(localStorage.getItem('userLoggedIn'));
  }
}
