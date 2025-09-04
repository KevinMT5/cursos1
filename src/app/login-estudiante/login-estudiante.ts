import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-estudiante',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-estudiante.html',
  styleUrls: ['./login-estudiante.scss']
})
export class LoginEstudianteComponent {
  email: string = '';
  password: string = '';

  login() {
    if (this.email && this.password) {
      alert(`Bienvenido estudiante: ${this.email}`);
      // aquí luego puedes redirigir al dashboard del estudiante
    } else {
      alert('Por favor, complete todos los campos');
    }
  }
}
