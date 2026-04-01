import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskForm } from '../../components/task-form/task-form';
import { TaskList } from '../../components/task-list/task-list';
import { CreateTaskData, Task } from '../../models/task.model';
import { TaskService } from '../../../../core/services/task.service';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [AsyncPipe, TaskForm, TaskList],
  templateUrl: './tasks-page.html',
  styleUrl: './tasks-page.scss',
})
export class TasksPage {
  private readonly taskService = inject(TaskService);

  readonly tasks$: Observable<Task[]> = this.taskService.getTasks();

  createTask(taskData: CreateTaskData): void {
    this.taskService.addTask(taskData);
  }

  toggleTaskStatus(taskId: string): void {
    this.taskService.toggleTaskStatus(taskId);
  }

  deleteTask(taskId: string): void {
    this.taskService.deleteTask(taskId);
  }
}
