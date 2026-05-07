import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastState = {
  type: 'success' | 'error' | 'loading' | null;
  message?: string;
};

@Injectable({ providedIn: 'root' })
export class ToastStateService {
  private toastSubject = new BehaviorSubject<ToastState>({ type: null });
  toast$ = this.toastSubject.asObservable();

  showSuccess(message: string) {
    this.toastSubject.next({ type: 'success', message });
  }

  showError(message: string) {
    this.toastSubject.next({ type: 'error', message });
  }

  showLoading(message: string) {
    this.toastSubject.next({ type: 'loading', message });
  }

  clear() {
    this.toastSubject.next({ type: null });
  }
}
