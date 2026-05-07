import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent implements OnInit {
  userToken = null;
  open = false;

  currentRoute = '';

  constructor(private router: Router) {
    this.currentRoute = this.router.url;
  }
  ngOnInit(): void {}
}
