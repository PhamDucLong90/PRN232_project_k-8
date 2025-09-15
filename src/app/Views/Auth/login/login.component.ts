import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../Services/AuthServices/auth.service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',

  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      userName: new FormControl('', Validators.required),
      passWord: new FormControl('', Validators.required),
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.errorMessage = '';
      const { userName, passWord } = this.loginForm.value;

      //gửi request post đến server backend
      //pipe : xử lí luồng dữ liệu
      this.authService
        .login({ userName, passWord })

        .subscribe({
          next: (response) => {
            localStorage.setItem('token', response.token);

            localStorage.setItem('refreshToken', response.refreshToken);

            this.router.navigate(['/dashboard']);
          },
          error: () => {
            this.errorMessage = 'Đăng nhập thất bại !!! , hãy thử lại';
          },
        });
    }
  }
}
