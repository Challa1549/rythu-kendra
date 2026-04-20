import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  constructor(private rs: Router) {}
  username: any;
  password: any;
  reqPwd: any;
  name: any;
  repPwd: any;
  btnText: string = 'Show';
  btnText1: string = 'Show';
  btnText2: string = 'Show';
  @ViewChild('pwdInput') inp!: ElementRef;
  passwordToggle() {
    if (this.inp.nativeElement.type == 'password') {
      this.inp.nativeElement.type = 'text';
      this.btnText = 'Hide';
    } else {
      this.inp.nativeElement.type = 'password';
      this.btnText = 'Show';
    }
  }
  @ViewChild('pwdInput1') pwd!: ElementRef;
  passwordToggle1() {
    if (this.pwd.nativeElement.type == 'password') {
      this.pwd.nativeElement.type = 'text';
      this.btnText1 = 'Hide';
    } else {
      this.pwd.nativeElement.type = 'password';
      this.btnText1 = 'Show';
    }
  }
  @ViewChild('pwdInput2') reqpwd!: ElementRef;
  passwordToggle2() {
    if (this.reqpwd.nativeElement.type == 'password') {
      this.reqpwd.nativeElement.type = 'text';
      this.btnText2 = 'Hide';
    } else {
      this.reqpwd.nativeElement.type = 'password';
      this.btnText2 = 'Show';
    }
  }
  ngOnInit() {
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('AdminLoggedIn');
  }
  checkLogin() {
    if (this.username == 'Admin') {
      localStorage.setItem('AdminLoggedIn', this.username);
      if (this.password == 'admin') {
        Swal.fire({
          icon: 'success',
          title: 'Welcome Admin',
          text: 'Login successful',
          timer: 1500,
          showConfirmButton: false,
        });

        setTimeout(() => {
          this.rs.navigateByUrl('/admin');
        }, 1500);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops',
          text: 'Wrong password',
        });
      }
    } else if (this.username != 'Admin') {
      this.reqPwd = this.username.slice(0, 3) + '@' + '123';

      if (this.password == this.reqPwd) {
        localStorage.setItem('userLoggedIn', this.username);

        Swal.fire({
          icon: 'success',
          title: `Welcome ${this.username}`,
          text: 'Login successful',
          timer: 1500,
          showConfirmButton: false,
        });

        setTimeout(() => {
          this.rs.navigateByUrl('/user');
        }, 1500);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Invalid Credentials',
          text: 'Username / Password is not correct',
        });
      }
    } else {
      this.rs.navigateByUrl('/');
    }
  }
  checkSignin() {
    this.reqPwd = this.username.slice(0, 3) + '@' + '123';

    if (this.password == this.reqPwd) {
      Swal.fire({
        icon: 'success',
        title: 'Signup Successful',
        text: 'Account created',
        timer: 1500,
        showConfirmButton: false,
      });

      this.rs.navigateByUrl('/');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Input',
        text: 'Username / Password is not correct',
      });
    }
  }
}
