import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CreateTaskData, Task, TaskStatus } from '../../features/tasks/models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly storageKey = 'portfolio_tasks';

  private readonly tasksSubject = new BehaviorSubject<Task[]>(this.loadTasks());

  readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  getTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  addTask(taskData: CreateTaskData): void {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    const updatedTasks = [newTask, ...this.tasksSubject.value];
    this.updateState(updatedTasks);
  }

  updateTask(updatedTask: Task): void {
    const updatedTasks = this.tasksSubject.value.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    );

    this.updateState(updatedTasks);
  }

  deleteTask(taskId: string): void {
    const updatedTasks = this.tasksSubject.value.filter(
      (task) => task.id !== taskId
    );

    this.updateState(updatedTasks);
  }

  toggleTaskStatus(taskId: string): void {
    const updatedTasks = this.tasksSubject.value.map((task) => {
      if (task.id !== taskId) {
        return task;
      }

      const newStatus: TaskStatus =
        task.status === 'pending' ? 'completed' : 'pending';

      return {
        ...task,
        status: newStatus,
      };
    });

    this.updateState(updatedTasks);
  }

  private updateState(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    this.saveTasks(tasks);
  }

  private loadTasks(): Task[] {
    const storedTasks = localStorage.getItem(this.storageKey);

    if (storedTasks) {
      try {
        return JSON.parse(storedTasks) as Task[];
      } catch (error) {
        console.error('Error al leer las tareas desde localStorage:', error);
        localStorage.removeItem(this.storageKey);
      }
    }

    const initialTasks = this.getInitialTasks();
    this.saveTasks(initialTasks);
    return initialTasks;
  }

  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  private getInitialTasks(): Task[] {
    return [
      {
        id: crypto.randomUUID(),
        title: 'Preparar estructura del proyecto',
        description: 'Crear carpetas base y organizar el proyecto por features.',
        priority: 'high',
        status: 'completed',
        dueDate: '2026-03-28',
        createdAt: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: 'Crear modelo Task',
        description: 'Definir la interfaz y los tipos de prioridad y estado.',
        priority: 'medium',
        status: 'pending',
        dueDate: '2026-03-29',
        createdAt: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: 'Implementar TaskService',
        description: 'Añadir lógica de lectura, escritura y persistencia.',
        priority: 'high',
        status: 'pending',
        dueDate: '2026-03-30',
        createdAt: new Date().toISOString(),
      },
    ];
  }
}
