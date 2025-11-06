import { Component } from '@angular/core';
import { AssignmentComponent } from './assignment/assignment.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AssignmentComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }
