import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductServicesService {
  constructor() {}
  Products = [
    {
      id: 1,
      name: 'Urea',
      type: 'Fertilizer',
      weight: '45 kgs',
      price: 266,
      stock: 50,
      image: 'assets/1.webp',
    },
    {
      id: 2,
      name: 'DAP',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 1350,
      stock: 30,
      image: 'assets/2.webp',
    },
    {
      id: 3,
      name: 'Potash (MOP)',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 1700,
      stock: 20,
      image: 'assets/3.webp',
    },
    {
      id: 4,
      name: 'Single Super Phosphate (SSP)',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 550,
      stock: 30,
      image: 'assets/4.jpg',
    },
    {
      id: 5,
      name: 'Water Soluble Fertilizer',
      type: 'Fertilizer',
      weight: '1 kg',
      price: 300,
      stock: 150,
      image: 'assets/5.jpg',
    },

    {
      id: 6,
      name: 'NPK 20:20:0',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 1250,
      stock: 40,
      image: 'assets/6.png',
    },
    {
      id: 7,
      name: 'NPK 19:19:19',
      type: 'Fertilizer',
      weight: '25 kgs',
      price: 1500,
      stock: 35,
      image: 'assets/7.webp',
    },
    {
      id: 8,
      name: 'NPK 10:26:26',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 1400,
      stock: 25,
      image: 'assets/8.jpg',
    },
    {
      id: 9,
      name: 'Zinc Sulphate',
      type: 'Fertilizer',
      weight: '25 kgs',
      price: 800,
      stock: 60,
      image: 'assets/9.jpg',
    },
    {
      id: 10,
      name: 'Gypsum',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 400,
      stock: 45,
      image: 'assets/10.jpg',
    },

    {
      id: 11,
      name: 'Ammonium Sulphate',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 900,
      stock: 30,
      image: 'assets/11.webp',
    },
    {
      id: 12,
      name: 'Calcium Nitrate',
      type: 'Fertilizer',
      weight: '25 kgs',
      price: 1200,
      stock: 20,
      image: 'assets/12.jpg',
    },
    {
      id: 13,
      name: 'Magnesium Sulphate',
      type: 'Fertilizer',
      weight: '25 kgs',
      price: 700,
      stock: 25,
      image: 'assets/13.png',
    },
    {
      id: 14,
      name: 'Bio Fertilizer',
      type: 'Fertilizer',
      weight: '1 kg',
      price: 200,
      stock: 200,
      image: 'assets/14.jpg',
    },
    {
      id: 15,
      name: 'Vermicompost',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 600,
      stock: 40,
      image: 'assets/15.webp',
    },

    {
      id: 16,
      name: 'Neem Coated Urea',
      type: 'Fertilizer',
      weight: '45 kgs',
      price: 270,
      stock: 55,
      image: 'assets/16.jpg',
    },
    {
      id: 17,
      name: 'Organic Manure',
      type: 'Fertilizer',
      weight: '50 kgs',
      price: 500,
      stock: 35,
      image: 'assets/17.jpg',
    },
    {
      id: 18,
      name: 'Humic Acid',
      type: 'Fertilizer',
      weight: '1 kg',
      price: 450,
      stock: 70,
      image: 'assets/18.webp',
    },
    {
      id: 19,
      name: 'Seaweed Extract',
      type: 'Fertilizer',
      weight: '1 litre',
      price: 650,
      stock: 40,
      image: 'assets/19.webp',
    },
    {
      id: 20,
      name: 'Micronutrient Mix',
      type: 'Fertilizer',
      weight: '5 kgs',
      price: 900,
      stock: 25,
      image: 'assets/20.webp',
    },
  ];
  getProducts() {
    return of(this.Products);
  }
  getProductLength() {
    return this.Products.length;
  }
  getProductById(pid: any) {
    var reqProduct = this.Products.find((p) => p.id == pid);
    return reqProduct;
  }
  addProducts(obj: any) {
    this.Products.push(obj);
    return 'Added Succesfully';
  }
  updateProduct(obj: any) {
    var index = this.Products.findIndex((p) => p.id == obj.id);
    if (index != -1) {
      this.Products.splice(index, 1, obj);
      return 'Product Updated';
    } else {
      return 'Oops';
    }
  }
  deleteProducts(pid: any) {
    var index = this.Products.findIndex((p) => p.id == pid);
    if (index != -1) {
      this.Products.splice(index, 1);
      return 'Successfully Deleted';
    } else {
      return 'Oops';
    }
  }
}
