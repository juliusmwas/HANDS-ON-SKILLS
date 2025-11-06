import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assignment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assignment.component.html',
  styleUrls: ['./assignment.component.css']
})
export class AssignmentComponent {
  taskText = '';
  tasks: string[] = [];

  addTask() {
    if (this.taskText.trim()) {
      this.tasks.push(this.taskText.trim());
      this.taskText = '';
    }
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
