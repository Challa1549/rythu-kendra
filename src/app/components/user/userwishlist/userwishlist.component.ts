import { Component } from '@angular/core';
import { WishlistService } from '../../../services/wishlist.service';
import { CartService } from '../../../services/cart.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userwishlist',
  templateUrl: './userwishlist.component.html',
  styleUrl: './userwishlist.component.css',
})
export class UserwishlistComponent {
  constructor(
    private wish: WishlistService,
    private cart: CartService,
    private router: Router,
  ) {}
  wishItems: any;
  result: any;
  ngOnInit() {
    this.wish
      .getWishItems(localStorage.getItem('userLoggedIn'))
      .subscribe((res) => {
        this.wishItems = res;
      });
  }
  username = localStorage.getItem('userLoggedIn');
  moveToCart(obj: any) {
    this.result = this.cart.addToCart({
      ...obj,
      username: this.username,
    });
    this.wish.removeFromWishlist(obj.id, this.username);

    Swal.fire({
      icon: 'success',
      title: 'Added to Cart',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.router.navigateByUrl('/user/cart');
  }
  deleteWishItem(obj: any) {
    this.result = this.wish.removeFromWishlist(
      obj.id,
      (this.username = localStorage.getItem('userLoggedIn')),
    );
    Swal.fire({
      icon: 'success',
      title: 'Removed From Wishlist',
      text: this.result,
      timer: 1200,
      showConfirmButton: false,
    });
    this.wish
      .getWishItems(localStorage.getItem('userLoggedIn'))
      .subscribe((res) => {
        this.wishItems = res;
      });
  }
}
