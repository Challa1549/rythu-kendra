import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  constructor() {}
  orders: any[] = [];
  orderNow(obj: any) {
    this.orders.push(obj);
    return 'Order placed successfully';
  }
  getOrdersByUsername(str: any) {
    return of(this.orders.filter((obj: any) => obj.username == str));
  }
  getOrderLength(str: any) {
    return this.orders.filter((obj: any) => obj.username == str).length;
  }
  getAllOrders() {
    return of(this.orders);
  }
}
