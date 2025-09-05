import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-userlogin',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './userlogin.component.html',
  styleUrl: './userlogin.component.css'
})

export class UserloginComponent implements OnInit {
  signUpForm: FormGroup;
  loginForm: FormGroup;
  signUpUser: any[] = [];
  userExists: boolean = false;
  invalidLogin: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userService: UserService 
  ) {
    this.signUpForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });

    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const localStorageData = localStorage.getItem('signUpUser');
    if (localStorageData) {
      this.signUpUser = JSON.parse(localStorageData);
    }
  }

  onSignUp() {
    if (this.signUpForm.invalid) {
      return;
    }

    const { userName, email, password } = this.signUpForm.value;
    this.userExists = this.signUpUser.some(user => user.userName === userName);

    if (this.userExists) {
      return;
    }

    this.signUpUser.push({ userName, email, password });
    localStorage.setItem('signUpUser', JSON.stringify(this.signUpUser));
    this.signUpForm.reset();
  }

  onLogin() {
    if (this.loginForm.invalid) {
      return;
    }

    const { userName, password } = this.loginForm.value;
    const user = this.signUpUser.find(user => user.userName === userName && user.password === password);

    this.invalidLogin = !user;

    if (user) {
      this.userService.setLoggedInUser(user); 
      this.router.navigate(['/']);
      window.dispatchEvent(new Event('userLoggedIn'));
    }
  }
}