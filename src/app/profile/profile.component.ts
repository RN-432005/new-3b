import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'] // ✅ ADD THIS
})
export class ProfileComponent {

  user: any = {};

  constructor(private router: Router) {}

  ngOnInit() {
    const data = localStorage.getItem('currentUser');
    this.user = JSON.parse(data || '{}');
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}