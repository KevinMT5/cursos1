import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoursesService } from './courses.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courses.html',
  styleUrls: ['./courses.scss']   // 👈 seguro usar styleUrls plural
})
export class Courses {
  cursos: any[] = [];

  constructor(private coursesService: CoursesService) {}

  ngOnInit() {
    this.coursesService.getCourses().subscribe({
      next: data => {
        console.log('Cursos cargados:', data); // 👈 depuración
        this.cursos = data;
      },
      error: err => console.error('Error al cargar cursos:', err)
    });
  }
}
