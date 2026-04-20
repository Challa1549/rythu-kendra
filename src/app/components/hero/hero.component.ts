import { Component } from '@angular/core';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  res: any;
  ngOnInit() {
    var accepted = localStorage.getItem('termsAccepted');
    if (!accepted) {
      setTimeout(() => {
        this.showTerms();
      }, 500);
    }
  }
  showTerms() {
    Swal.fire({
      title: 'Terms & Conditions',
      text: 'Do you agree to use this platform responsibly for managing agricultural products?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'I Agree',
      cancelButtonText: 'Decline',
      confirmButtonColor: '#2e7d32',
      cancelButtonColor: '#d84343',
    }).then((res) => {
      if (res.isConfirmed) {
        localStorage.setItem('termsAccepted', 'true');
      } else {
        window.location.href = 'https://www.google.com';
      }
    });
  }
}
