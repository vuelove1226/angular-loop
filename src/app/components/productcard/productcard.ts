import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-productcard',
  imports: [],
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard {
  @Input() product: any;
  @Output() onEdit = new EventEmitter<void>();

  handleEdit() {
    this.onEdit.emit(this.product);
  }
}
