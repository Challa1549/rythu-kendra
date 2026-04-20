import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admindashboard',
  templateUrl: './admindashboard.component.html',
  styleUrl: './admindashboard.component.css',
})
export class AdmindashboardComponent {
  constructor(private rs: Router) {}
  logOutAdmin() {
    localStorage.removeItem('AdminLoggedIn');
    this.rs.navigateByUrl('/');
  }
  username: any;
  ngOnInit() {
    this.username = localStorage.getItem('AdminLoggedIn');
    if (!localStorage.getItem('AdminLoggedIn')) {
      this.rs.navigateByUrl('/');
    }
  }
}
