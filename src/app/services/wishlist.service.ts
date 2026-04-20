import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  constructor() {}
  wishlist: any = [];
  addToWishlist(obj: any) {
    this.wishlist.push(obj);
    return 'Product is moved to Wishlist Yay..!!';
  }
  getWishItems(str: any) {
    return of(this.wishlist.filter((obj: any) => obj.username == str));
  }
  getWishLength(str: any) {
    return this.wishlist.filter((obj: any) => obj.username == str).length;
  }
  getAllWishItems() {
    return of(this.wishlist);
  }
  removeFromWishlist(id: any, username: any) {
    this.wishlist = this.wishlist.filter(
      (item: any) => !(item.id === id && item.username === username),
    );
    return 'Successfully removed';
  }
}
