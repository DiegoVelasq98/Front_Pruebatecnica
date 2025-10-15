import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private usuarioService: UsuarioService, private router: Router) {}

  async login() {
    try {
      await this.usuarioService.login(this.email, this.password);
      alert('Inicio de sesión exitoso ');
      this.router.navigate(['/productos']);
    } catch {
      alert('Credenciales inválidas ');
    }
  }
}
