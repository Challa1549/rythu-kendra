import { Component } from '@angular/core';
import { OrdersService } from '../../../services/orders.service';
import { ProductServicesService } from '../../../services/product-services.service';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { Chart } from 'chart.js/auto';
@Component({
  selector: 'app-adminhome',
  templateUrl: './adminhome.component.html',
  styleUrl: './adminhome.component.css',
})
export class AdminhomeComponent {
  ordersItems: any;
  orderLength: any;
  productsItems: any;
  productLength: any;
  cartItems: any;
  cartLength: any;
  wishItems: any;
  wishLength: any;
  user: any;
  products: any = [];
  constructor(
    private order: OrdersService,
    private product: ProductServicesService,
    private cart: CartService,
    private wish: WishlistService,
  ) {}
  ngOnInit() {
    this.order.getAllOrders().subscribe((res) => {
      this.ordersItems = res;
    });
    this.orderLength = this.ordersItems.length;

    this.cart.getCartItems().subscribe((res) => {
      this.cartItems = res;
    });
    this.cartLength = this.cartItems.length;

    this.wish.getAllWishItems().subscribe((res) => {
      this.wishItems = res;
    });
    this.wishLength = this.wishItems.length;

    this.product.getProducts().subscribe((res) => {
      this.productsItems = res;
      this.productLength = this.productsItems.length;

      const labels = this.productsItems.map((p: any) => p.name);
      const stockData = this.productsItems.map((p: any) => p.stock);

      new Chart('stockChart', {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [
            {
              label: 'Stock',
              data: stockData,
              backgroundColor: '#2e7d32',
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
        },
      });
    });
  }
}
