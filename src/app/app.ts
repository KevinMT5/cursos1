import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Courses } from './courses/courses';
import { Dashboard } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Courses,Dashboard],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('cursos1');
}
