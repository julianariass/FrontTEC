import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router: Router, private http: HttpClient) {}

  onLogin(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const email = (form.elements.namedItem('username') as HTMLInputElement).value.trim();
    const password = (form.elements.namedItem('password') as HTMLInputElement).value.trim();

    this.http.post("http://localhost:3000/login", { email, password }).subscribe({
      next: (res: any) => {
        alert(res.mensaje);

        // Guardamos el rol en el navegador
        localStorage.setItem("role", res.role);

        // Redirección
        if (res.role === "ADMIN") {
          this.router.navigate(['/home']);
        } else {
          this.router.navigate(['/cliente']);
        }
      },
      error: (err) => {
        alert(err.error.error);
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }

  goToRecoverPassword() {
    this.router.navigate(['/recuperar-contrasena']);
  }

  isAdmin() {
    return localStorage.getItem("role") === "ADMIN";
  }
}
