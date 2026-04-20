import { Injectable } from '@angular/core';
import { of } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor() {}
  cart: any = [];
  addToCart(obj: any) {
    this.cart.push(obj);
    return 'Product added to cart Successfully';
  }
  getCartLength(str: any) {
    return this.cart.filter((obj: any) => obj.username == str).length;
  }
  getCartByUsername(username: any) {
    return of(this.cart.filter((p: any) => p.username == username));
  }
  getCartItems() {
    return of(this.cart);
  }
  removeCartItem(id: any, username: any) {
    this.cart = this.cart.filter(
      (item: any) => !(item.id === id && item.username === username),
    );
    return "Successfully removed"
  }
  
}
