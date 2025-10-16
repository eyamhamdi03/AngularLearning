import { inject, Injectable } from '@angular/core';
import { UUID_TOKEN } from '../../../injection tokens/uuid.injection-token';
import { User } from '../../../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor() {}
  uuid = inject(UUID_TOKEN);

  private users: User[] = [];

  addUser(user: User) {
    user.id = this.uuid();
    this.users.push(user);
  }

  getUsers(): User[] {
    return this.users;
  }
  deleteUser(user: User): boolean {
    const index = this.users.indexOf(user);
    if (index > -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  }
}
