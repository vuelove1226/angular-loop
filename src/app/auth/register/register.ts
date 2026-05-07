import { Component, OnInit } from '@angular/core';
import { Header } from '../../components/header/header';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { NgClass, CommonModule } from '@angular/common';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { first } from 'rxjs';
import { AuthService } from '../../_services';
import { ToastStateService } from '../../_services/toast.state.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [Header, CommonModule, RouterModule, NgClass, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;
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
  ) {
    // if (this.AuthService.tokenValue) {
    //   this.router.navigate(['/']);
    // }
  }

  ngOnInit() {
    this.registerForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', Validators.required],
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  get f() {
    return this.registerForm.controls;
  }

  onSubmit() {
    this.submitted = true;

    if (this.registerForm.invalid) return;

    this.loading = true;

    this.authService
      .register({
        username: this.f['username'].value,
        password: this.f['password'].value,
        email: this.f['email'].value,
      })
      // .pipe(first())
      .subscribe({
        next: () => {
          setTimeout(() => {
            this.toastState.showSuccess('Proceed Sccessfully');
          }, 100);
          this.router.navigate([this.returnUrl]);
        },
        error: (error) => {
          this.error = error;
          this.loading = false;
          setTimeout(() => {
            this.toastState.showError(error);
          }, 100);
        },
      });
  }
}
