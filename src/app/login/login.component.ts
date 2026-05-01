import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] // ✅ ADD THIS LINE
})
export class LoginComponent {

  constructor(private http: HttpClient, private router: Router) {}

  user = {
    email: '',
    password: ''
  };

  loginUser() {
    this.http.get<any[]>('http://localhost:5000/api/users')
      .subscribe(users => {

        const found = users.find(u =>
          u.email === this.user.email &&
          u.password === this.user.password
        );

        if (found) {
          localStorage.setItem('currentUser', JSON.stringify(found));
          this.router.navigate(['/profile']);
        } else {
          alert("Invalid credentials");
        }
      });
  }
}