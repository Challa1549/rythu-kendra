import { Component } from '@angular/core';
import { OrdersService } from '../../../services/orders.service';

@Component({
  selector: 'app-view-orders',
  templateUrl: './view-orders.component.html',
  styleUrl: './view-orders.component.css',
})
export class ViewOrdersComponent {
  constructor(private order: OrdersService) {}
  orders: any;
  ngOnInit() {
    this.order.getAllOrders().subscribe((res) => {
      this.orders = res;
      console.log(this.orders);
    });
  }
}
