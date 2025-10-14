import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';
import { LoggerService } from './logger.service';
import { UUID_TOKEN } from '../injection tokens/uuid.injection-token';
@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private loggerService = inject(LoggerService);
  private todos: Todo[] = [];
  constructor() {}
  uuid = inject(UUID_TOKEN);
  addTodo(todo: Todo): void {
    todo.id = this.uuid();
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
