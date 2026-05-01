import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  constructor(private http: HttpClient, private router: Router) {}

  user = {
    name: '',
    email: '',
    password: ''
  };

  registerUser() {
    this.http.post('http://localhost:5000/api/users', this.user)
      .subscribe(() => {
        alert("Registered Successfully");
        this.router.navigate(['/login']);
      });
  }
}