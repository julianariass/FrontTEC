import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  userRole: string = '';

  constructor() {
    this.loadSession();
  }

  // Guarda el rol al iniciar sesión
  setRole(role: string) {
    this.userRole = role;
    localStorage.setItem('role', role);
  }

  // Recupera la sesión desde localStorage
  loadSession() {
    this.userRole = localStorage.getItem('role') || '';
  }

  // Limpia la sesión
  logout() {
    this.userRole = '';
    localStorage.removeItem('role');
  }
}
