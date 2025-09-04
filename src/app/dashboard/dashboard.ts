import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,                 // 👈 importante
  imports: [CommonModule],          // 👈 para *ngIf, *ngFor si luego usas
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard {
  constructor(private router: Router) {}

  entrarModo(rol: string) {
    if (rol === 'maestro') {
      this.router.navigate(['/login-maestro']);   // 👈 ruta a maestro
    } else if (rol === 'estudiante') {
      this.router.navigate(['/login-estudiante']);    // 👈 ruta a login estudiante
    }
  }
}
