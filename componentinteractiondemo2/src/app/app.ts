import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddTask } from './add-task/add-task';
import { ShowTask } from './show-task/show-task';
import { Task } from './models/task';

@Component({
  selector: 'app-root',
  imports: [AddTask,ShowTask],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  datas:Array<Task>=[];
  protected readonly title = signal('componentinteractiondemo2');
  receiveTask(task:Task){
    this.datas.push(task);
  }
}
