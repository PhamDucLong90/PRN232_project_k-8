import { Injectable } from '@angular/core';
import { AuthService } from '../AuthServices/auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'http://localhost:5046/api/admin/user'; // Cập nhật URL backend của bạn

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.auth.getToken(); // Lấy token từ AuthService
    // console.log('gia tri cua token la ' + token);
    return new HttpHeaders()
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json');
  }
  getUsersPaging(
    currentPage: number,
    pageSize: number,
    searchString: string
  ): Observable<any> {
    return this.http.get(
      `${
        this.apiUrl
      }/pagging?currentPage=${currentPage}&pageSize=${pageSize}&searchString=${encodeURIComponent(
        searchString
      )}`,
      { headers: this.getHeaders() }
    );
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/getUser/${id}`, {
      headers: this.getHeaders(),
    });
  }

  updateUser(id: string, user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, user, {
      headers: this.getHeaders(),
    });
  }

  getAllRoles(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/roles`, {
      headers: this.getHeaders(),
    }); // Thêm endpoint này nếu chưa có
  }

  //cretae
  createUser(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/createUser`, user, {
      headers: this.getHeaders(),
    });
  }

  //aactive user
  // UserService.ts
  ActiveUser(userName: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/activeUser?userName=${encodeURIComponent(userName)}`, // Hoặc dùng body nếu backend yêu cầu
      {}, // Body rỗng, thay bằng { userName } nếu backend cần
      {
        headers: this.getHeaders(),
      }
    );
  }

  //http://localhost:5046/api/admin/user/assing-role-to-user/phamlong

  assignRolesToUser(userName: string, role: string[]): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/assing-role-to-user/${userName}`,
      role,
      { headers: this.getHeaders() }
    ); // Thêm endpoint này nếu chưa có
  }
}
