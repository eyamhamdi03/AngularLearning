import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';
import { LoggerService } from './logger.service';
@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);
  private todos: Todo[] = [];
  constructor() {}

  addTodo(todo: Todo): void {
    this.todos.push(todo);
    this.loggerService.logger(`todo : ${todo.name} added`);
  }

  getTodos(): Todo[] {
    return this.todos;
  }
  deleteTodo(todo: Todo): boolean {
    const index = this.todos.indexOf(todo);
    if (index > -1) {
      this.todos.splice(index, 1);
      this.loggerService.logger(`todo : ${todo.name} deleted`);
      return true;
    }
    return false;
  }
  logTodos() {
    this.loggerService.logger(this.todos);
  }
}
