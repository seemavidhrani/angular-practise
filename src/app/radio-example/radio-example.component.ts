import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-radio-example',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './radio-example.component.html',
  styleUrl: './radio-example.component.scss'
})
export class RadioExampleComponent {
GenderName:string="";

radioChange(event: any){
  console.log(event)
  this.GenderName=event
}
}

