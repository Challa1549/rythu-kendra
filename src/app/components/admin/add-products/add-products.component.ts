import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ProductServicesService } from '../../../services/product-services.service';
@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrl: './add-products.component.css',
})
export class AddProductsComponent {
  results: any;
  productForm: FormGroup = new FormGroup({});
  constructor(
    private sri: FormBuilder,
    private service: ProductServicesService,
  ) {
    this.productForm = this.sri.group({
      id: [' ', Validators.required],
      name: [' ', Validators.required],
      price: [' ', Validators.required],
      stock: [' ', Validators.required],
      image: [' ', Validators.required],
    });
  }
  addNow() {
    this.results = this.service.addProducts(this.productForm.value);
    this.productForm.reset();
    Swal.fire({
      title: 'Addition of Products',
      text: this.results,
      icon: 'success',
    });
  }
}
