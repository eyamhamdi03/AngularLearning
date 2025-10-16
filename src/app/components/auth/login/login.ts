import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: WritableSignal<string> = signal('');
  username: WritableSignal<string> = signal('myUserName');
  password: WritableSignal<string> = signal('');
  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted!', { email: this.email, password: this.password });
    }
  }
}
