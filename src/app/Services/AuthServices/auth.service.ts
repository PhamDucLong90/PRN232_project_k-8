import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { loginRequest } from '../../Models/login-request';

import { Observable } from 'rxjs';
import { authenResult } from '../../Models/authen-result';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5046/api/admin/auth'; //api url từ backend
  private token: string | null = null; // Lưu token sau khi đăng nhập
  private permissions: string[] = []; // Lưu danh sách permissionss

  // inject dependency HttpClient, một services có sẵn của angular
  constructor(private http: HttpClient) {
    // Khởi tạo token và permissions từ localStorage khi load
    this.token = localStorage.getItem('token1');
    if (this.token) {
      this.setPermissionsFromToken(this.token);
    }
  }

  //login, trả về authenResult , lưu token vào biến token sau đó giải mã token
  login(login: loginRequest): Observable<authenResult> {
    return this.http.post<authenResult>(`${this.apiUrl}/login`, login).pipe(
      tap((response) => {
        this.token = response.token; // Lưu token
        localStorage.setItem('token1', this.token); // lưu vào storage
        this.setPermissionsFromToken(response.token); // Giải mã và lưu permissions
        console.log('login thành công');
        console.log(this.permissions);
      })
    );
  }

  //lấy token
  getToken(): string | null {
    return this.token;
  }

  //lấy danh sách các permission trong token
  getPermissions(): string[] {
    return this.permissions;
  }

  //giải mã token để lấy permission
  private setPermissionsFromToken(token: string): void {
    if (!token) return;

    try {
      // Tách phần payload của JWT (phần giữa)
      const payload = token.split('.')[1]; // Lấy phần payload (index 1)
      const decodedPayload = JSON.parse(atob(payload)); // Giải mã base64
      // Giả định permissions được lưu trong trường 'permissions' trong payload
      this.permissions = decodedPayload.permission || [];
    } catch (error) {
      console.error('Error decoding token:', error);
      this.permissions = []; // Đặt rỗng nếu lỗi
    }
  }
}
