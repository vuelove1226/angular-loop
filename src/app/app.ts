import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HotToastService } from '@ngxpert/hot-toast';
import { ToastStateService } from '../app/_services/toast.state.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontend-angular');
  constructor(
    private toast: HotToastService,
    private toastState: ToastStateService,
  ) {}

  ngOnInit() {
    this.toastState.toast$.subscribe((state) => {
      if (!state.type) return;

      switch (state.type) {
        case 'success':
          this.toast.success(state.message || 'Success');
          break;
        case 'error':
          this.toast.error(state.message || 'Error');
          break;
        case 'loading':
          this.toast.loading(state.message || 'Loading...');
          break;
      }
    });
  }
}
