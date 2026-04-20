import { Component } from '@angular/core';
import { ProductServicesService } from '../../../services/product-services.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';
import { WishlistService } from '../../../services/wishlist.service';
import { OrdersService } from '../../../services/orders.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-userproductdetails',
  templateUrl: './userproductdetails.component.html',
  styleUrl: './userproductdetails.component.css',
})
export class UserproductdetailsComponent {
  reqPid: any;
  constructor(
    private rou: ActivatedRoute,
    private service: ProductServicesService,
    private cart: CartService,
    private wish: WishlistService,
    private orderService: OrdersService,
    private router: Router,
  ) {}
  product: any;
  ngOnInit() {
    this.reqPid = this.rou.snapshot.paramMap.get('pid');
    this.product = this.service.getProductById(this.reqPid);
  }
  result: any;
  addNow(obj: any) {
    this.result = this.cart.addToCart({
      ...obj,
      username: localStorage.getItem('userLoggedIn'),
    });

    Swal.fire({
      icon: 'success',
      title: 'Added to Cart',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.router.navigateByUrl('/user/products');
  }
  addWishlist(obj: any) {
    this.result = this.wish.addToWishlist({
      ...obj,
      username: localStorage.getItem('userLoggedIn'),
    });

    Swal.fire({
      icon: 'success',
      title: 'Added to Wishlist',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.router.navigateByUrl('/user/products');
  }
  address: any;
  phone: any;
  email: any;
  order: any;
  quantity: any;
  placeOrder() {
    if (!this.address || !this.phone || !this.email || !this.quantity) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all the required fields before placing the order.',
      });
      return; // This stops the rest of the code from running
    }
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
    this.router.navigateByUrl('/user/products');
  }
}
