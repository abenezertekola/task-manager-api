import { Injectable } from '@nestjs/common';
import { Task } from './task.model';

@Injectable()
export class TaskService {
  private tasks: Task[] = [];

  // Create Task
  createTask(title: string, description: string): Task {
    const newTask: Task = {
      id: this.tasks.length + 1,
      title,
      description,
      status: 'pending',
    };

    this.tasks.push(newTask);
    return newTask;
  }

  // Get All Tasks
  getAllTasks(): Task[] {
    return this.tasks;
  }

  // Update Task Status
  updateTaskStatus(id: number, status: 'pending' | 'completed'): Task | null {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return null;
    task.status = status;
    return task;
  }

  // Delete Task
  deleteTask(id: number): boolean {
    const index = this.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;
    this.tasks.splice(index, 1);
    return true;
  }
}
