import { Component } from '@angular/core';
import { OrdersService } from '../../../services/orders.service';

@Component({
  selector: 'app-useroders',
  templateUrl: './useroders.component.html',
  styleUrl: './useroders.component.css',
})
export class UserodersComponent {
  constructor(private order: OrdersService) {}
  orderItems: any;
  ngOnInit() {
    this.order
      .getOrdersByUsername(localStorage.getItem('userLoggedIn'))
      .subscribe((e) => {
        this.orderItems = e;
      });
  }
}
