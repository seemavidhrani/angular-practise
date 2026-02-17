import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RadioExampleComponent } from './radio-example/radio-example.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RadioExampleComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angPractice';
}
