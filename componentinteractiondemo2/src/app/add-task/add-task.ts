import { Component, EventEmitter, output, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../models/task';
import { ShowTask } from '../show-task/show-task';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule,ShowTask],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {
  task:Task = new Task();

  @Output() taskAdded:EventEmitter<Task> = new EventEmitter<Task>();
  addTask() {
    this.taskAdded.emit(this.task);
    this.task = new Task();
  }
}