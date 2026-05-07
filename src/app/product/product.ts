import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Header } from '../components/header/header';
import { FooterComponent } from '../components/footer/footer';
import { Productcard } from '../components/productcard/productcard';
import { ProductService } from '../_services/product.service';
import { ModalComponent } from '../components/modal/modal';
import { debounceTime, distinctUntilChanged, Observable, switchMap } from 'rxjs';
import { Product } from '../_models/product';
import { ToastStateService } from '../_services/toast.state.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    Header,
    FooterComponent,
    Productcard,
    ModalComponent,
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
  ],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class ProductComponent implements OnInit {
  products$!: Observable<Product[]>;
  loading$!: Observable<boolean>;
  hasMore$!: Observable<boolean>;
  productForm!: FormGroup;
  loading = false;
  submitted = false;
  isUpdate = false;
  modalTitle = '';
  error = '';
  selectedProduct: Product | null = null;
  searchControl = new FormControl('');
  results: any[] = [];

  // products: any[] = [];
  constructor(
    private productService: ProductService,
    private formBuilder: FormBuilder,
    private toastState: ToastStateService,
  ) {}
  ngOnInit() {
    this.products$ = this.productService.products$;
    this.loading$ = this.productService.loading$;
    this.hasMore$ = this.productService.hasMore$;

    this.productService.refresh();

    this.productForm = this.formBuilder.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
    });
    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((term) => {
        this.productService.search(term);
      });
  }

  loadMore() {
    this.productService.loadMore();
  }
  isModalOpen = false;

  addProduct() {
    this.isModalOpen = true;
    this.isUpdate = false;
    this.modalTitle = 'Add New Product';
  }

  openEditModal(product: any) {
    this.selectedProduct = product;
    this.isModalOpen = true;
    this.isUpdate = true;
    this.modalTitle = 'Edit Product';
    this.productForm.patchValue({
      title: product.title,
      description: product.description,
    });
  }

  handleClose() {
    this.isModalOpen = false;
    this.isUpdate = false;
    this.productForm.reset();
  }

  handleOpen() {
    this.isModalOpen = true;
  }

  handleLoadMore() {
    this.productService.loadMore();
  }

  get f() {
    return this.productForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.productForm.invalid) {
      return;
    }

    this.loading = true;
    const request$ =
      this.isUpdate && this.selectedProduct
        ? this.productService.updateProduct(this.productForm.value, this.selectedProduct!.id)
        : this.productService.createProduct(this.productForm.value);

    request$.subscribe({
      next: () => this.handleSuccess(),
      error: (err) => this.handleError(err),
    });
  }

  handleSuccess() {
    setTimeout(() => {
      this.toastState.showSuccess('Product saved!');
    }, 100);
    this.loading = false;
    this.productForm.reset();
    this.isModalOpen = false;
    this.isUpdate = false;
    this.selectedProduct = null;
  }

  handleError(err: any) {
    this.loading = false;
    this.productForm.reset();
    setTimeout(() => {
      this.toastState.showError('Server Error');
    }, 100);
    console.error('Request failed', err);
  }
}
