import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsuarioService } from '../../services/usuario.service';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registro.component.html'
})
export class RegistroComponent {
  usuario: any = {};

  constructor(private usuarioService: UsuarioService, private router: Router) {}

  async registrar() {
    try {
      await this.usuarioService.register(this.usuario);
      alert('Usuario registrado correctamente');
      this.router.navigate(['/login']);
    } catch {
      alert('Error al registrar usuario');
    }
  }
}
