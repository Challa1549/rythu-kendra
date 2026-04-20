import { Component } from '@angular/core';
import { ProductServicesService } from '../../../services/product-services.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-manage-products',
  templateUrl: './manage-products.component.html',
  styleUrl: './manage-products.component.css',
})
export class ManageProductsComponent {
  constructor(private service: ProductServicesService) {}
  Products: any;
  results: any;
  dummy = {
    id: '',
    name: '',
    price: '',
    stock: '',
    image: '',
  };
  updateToDummy(upObj: any) {
    this.dummy = upObj;
    console.log(this.dummy);
  }
  storeinService() {
    this.results = this.service.updateProduct(this.dummy);

    Swal.fire({
      icon: 'success',
      title: 'Updated',
      text: this.results,
      timer: 1200,
      showConfirmButton: false,
    });
  }
  ngOnInit() {
    this.service.getProducts().subscribe((res) => {
      this.Products = res;
    });
  }
  deleteNow(pid: any) {
    this.results = this.service.deleteProducts(pid);

    Swal.fire({
      icon: 'error',
      title: 'Deleted',
      text: this.results,
      timer: 1200,
      showConfirmButton: false,
    });
  }
}
