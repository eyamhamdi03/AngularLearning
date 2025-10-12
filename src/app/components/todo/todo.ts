import { Component, inject } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Todo as TodoModel } from '../../models/todo.model';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-todo',
  imports: [JsonPipe, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
  providers: [TodoService],
})
export class Todo {
  private todoService = inject(TodoService);
  todos: TodoModel[] = [];
  todo = new TodoModel();

  constructor() {
    this.todos = this.todoService.getTodos();
  }
  addTodo() {
    this.todoService.addTodo(this.todo);
    this.todo = new TodoModel();
  }
  deleteTodo(todo: TodoModel) {
    this.todoService.deleteTodo(todo);
  }
  logTodos() {
    this.todoService.logTodos();
  }
}
