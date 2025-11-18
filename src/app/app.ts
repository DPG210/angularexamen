import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuCubos } from './components/menu-cubos/menu-cubos';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuCubos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angularexamen');
}
