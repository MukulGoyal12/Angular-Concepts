import { Component, Input } from '@angular/core';
import { Task } from '../models/task';

@Component({
  selector: 'app-show-task',
  imports: [],
  templateUrl: './show-task.html',
  styleUrl: './show-task.css',
})
export class ShowTask {
  @Input() tasks:Array<Task>=[];
}
