import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mycomponent } from './mycomponent/mycomponent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Mycomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
    name : string = 'Angular';
}
