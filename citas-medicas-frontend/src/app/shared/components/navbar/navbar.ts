import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../auth/services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styles: [`
    .navbar-brand { font-weight: 800; letter-spacing: 1px; }
    .nav-link { font-weight: 500; }
    .nav-link.active { border-bottom: 2px solid white; }
  `]
})
export class NavbarComponent implements OnInit {
  username: string | null = null;

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
  }

  onLogout(): void {
    this.authService.logout();
  }
}
