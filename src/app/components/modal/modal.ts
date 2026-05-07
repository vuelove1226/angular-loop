import { NgClass, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrls: ['./modal.css'],
})
export class ModalComponent {
  @Input() Product: any;
  @Input() modalTitle = '';

  @Output() onClose = new EventEmitter<void>();

  close() {
    this.onClose.emit();
  }

  onBackdropClick() {
    this.close();
  }
}
