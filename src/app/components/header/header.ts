import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../_services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  isLoggedIn: boolean = false;

  open = false;
  currentRoute = '';

  constructor(
    private router: Router,
    private authService: AuthService,
  ) {
    this.currentRoute = this.router.url;
  }

  menus = [
    { title: 'Homepage', icon: '../assets/images/Icon-homepage.svg', path: '/dashboard' },
    { title: 'Focus Point', icon: '../assets/images/Icon-focus-point.svg', path: '/product' },
    { title: 'Rewards', icon: '../assets/images/Icon-rewards.svg', path: 'rewards' },
    { title: 'Profile', icon: '../assets/images/Icon-profile.svg', path: 'profile' },
    {
      title: 'My Statistics',
      icon: '../assets/images/Icon-my-statistics.svg',
      path: 'my-statistics',
    },
    { title: 'Pricing', icon: '../assets/images/Icon-pricing.svg', path: 'pricing' },
  ];

  ngOnInit(): void {
    this.isLoggedIn = this.authService.isAuthenticated;
  }

  handleHambugerClick() {
    this.open = !this.open;
  }
  logoutHandler() {
    this.authService.logout();
    window.location.href = 'login';
  }
}
