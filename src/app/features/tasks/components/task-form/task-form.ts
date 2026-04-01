import { Component, EventEmitter, Output, inject } from "@angular/core"
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms"
import { CreateTaskData, TaskPriority } from "../../models/task.model"

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})

export class TaskForm {
  @Output() taskCreated = new EventEmitter<CreateTaskData>();

  private readonly FormBuilder = inject(FormBuilder);

  readonly taskForm = this.FormBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(60)]],
    description: [ '', [Validators.maxLength(180)]],
    priority: [ 'medium' as TaskPriority, [Validators.required]],
    dueDate: ['', [Validators.required]],
  });

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const formValue = this.taskForm.getRawValue();

    const newTask: CreateTaskData = {
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      priority: formValue.priority,
      status: 'pending',
      dueDate: formValue.dueDate,
    };

    this.taskCreated.emit(newTask);

    this.taskForm.reset({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
    });
  }
  isFieldInvalid(fieldName: 'title' | 'description' | 'dueDate'): boolean {
    const field = this.taskForm.get(fieldName);
    return !!field && field.invalid && field?.touched;
  }

}
