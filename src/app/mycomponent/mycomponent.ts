import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mycomponent',
  standalone: true,
  imports: [NgFor, FormsModule],
  templateUrl: './mycomponent.html',
  styleUrls: ['./mycomponent.css'],
})
export class Mycomponent {
  Student: any = { name: 'Siddhesh Madhu', age: 23, designation: 'Software Engineer' };

  arr: Array<number> = [1, 2, 3, 4, 5];

  onClick() { alert("Button Clicked!");}
}
