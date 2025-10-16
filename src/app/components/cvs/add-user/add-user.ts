import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-add-user',
  imports: [FormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
  providers: [UserService],
})
export class AddUser {
  private userService = inject(UserService);
  user: User = { id: '', name: '', firstname: '', age: 0, cin: '', job: '' };
  users: User[] = this.userService.getUsers();
  constructor() {}

  onSubmit(form: any) {
    if (form.valid) {
      this.userService.addUser(this.user);
      this.user = { id: '', name: '', firstname: '', age: 0, cin: '', job: '' };
      form.resetForm(this.user);
    }
  }
}
