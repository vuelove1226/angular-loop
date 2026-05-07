import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap, finalize } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Product } from '../_models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$ = this.productsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  private hasMoreSubject = new BehaviorSubject<boolean>(true);
  hasMore$ = this.hasMoreSubject.asObservable();

  private readonly API_URL = 'http://localhost:4000';
  private page = 0;
  private limit = 6;
  private searchTerm = '';

  constructor(private http: HttpClient) {
    this.loadMore();
  }
  private fetchProducts(append = false): void {
    if (this.loadingSubject.value) return;

    this.loadingSubject.next(true);

    this.http
      .get<Product[]>(
        `${this.API_URL}/products?page=${this.page}&limit=${this.limit}&search=${this.searchTerm}`,
      )
      .pipe(finalize(() => this.loadingSubject.next(false)))
      .subscribe({
        next: (newProducts) => {
          if (newProducts.length < this.limit) {
            this.hasMoreSubject.next(false);
          }
          const current = append ? this.productsSubject.value : [];
          const merged = [...current, ...newProducts].filter(
            (p, i, arr) => arr.findIndex((x) => x.id === p.id) === i,
          );

          this.productsSubject.next(merged);
        },
        error: (err) => console.error(err),
      });
  }
  loadMore(): void {
    if (!this.hasMoreSubject.value) return;

    this.page++;
    this.fetchProducts(true);
  }
  search(term: any): void {
    this.searchTerm = term;
    this.page = 1;
    this.hasMoreSubject.next(true);

    this.fetchProducts(false);
  }
  reset(): void {
    this.page = 1;
    this.hasMoreSubject.next(true);
    this.productsSubject.next([]);
  }
  refresh(): void {
    this.page = 1;
    this.searchTerm = '';
    this.hasMoreSubject.next(true);

    this.fetchProducts(false);
    
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    this.loadingSubject.next(true);

    return this.http.post<Product>(`${this.API_URL}/products`, product).pipe(
      tap((newProduct) => {
        if (this.productsSubject.value.length % 6 === 0) this.productsSubject.value.pop();
        this.productsSubject.next([newProduct, ...this.productsSubject.value]);
      }),
      finalize(() => this.loadingSubject.next(false)),
    );
  }
  updateProduct(updated: Product, id: number) {
    this.loadingSubject.next(true);

    return this.http.put<Product>(`${this.API_URL}/products/${id}`, updated).pipe(
      tap((newProduct) => {
        const updatedList = this.productsSubject.value.map((p) => (p.id === id ? newProduct : p));
        this.productsSubject.next(updatedList);
      }),
      finalize(() => this.loadingSubject.next(false)),
    );
  }

  remove(id: number): void {
    const filtered = this.productsSubject.value.filter((p) => p.id !== id);
    this.productsSubject.next(filtered);
  }
}
