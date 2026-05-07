import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { NgClass, CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Header } from '../../components/header/header';

import { AuthService } from '../../_services/auth.service';
import { ToastStateService } from '../../_services/toast.state.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [Header, CommonModule, RouterModule, NgClass, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loading = false;
  submitted = false;
  returnUrl!: string;
  error = '';

  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private toastState: ToastStateService,
  ) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService
      .login({ username: this.f['username'].value, password: this.f['password'].value })
      .subscribe({
        next: () => {
          this.router.navigate([this.returnUrl]);
          setTimeout(() => {
            this.toastState.showSuccess('Log In successfully');
          }, 100);
        },
        error: (err) => {
          console.error('Login failed', err);
          setTimeout(() => {
            this.toastState.showError(err);
          }, 100);
        },
      });
  }
}
