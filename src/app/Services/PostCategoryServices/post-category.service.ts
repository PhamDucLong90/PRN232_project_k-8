import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../AuthServices/auth.service';

@Injectable({
  providedIn: 'root',
})
export class PostCategoryService {
  private apiUrl = 'http://localhost:5046/api/admin/post-categories';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.auth.getToken(); // Lấy token từ AuthService
    // console.log('gia tri cua token la ' + token);
    return new HttpHeaders()
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json');
  }

  getCategories(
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

  getCategoryById(id: string): Observable<any> {
    return this.http.get(
      id === 'all' ? `${this.apiUrl}/all` : `${this.apiUrl}/${id}`
    );
  }

  createCategory(category: any): Observable<any> {
    return this.http.post(this.apiUrl, category, {
      headers: this.getHeaders(),
    });
  }

  updateCategory(id: string, category: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, category, {
      headers: this.getHeaders(),
    });
  }

  activeCategory(id: string): Observable<any> {
    return this.http.put(
      `${this.apiUrl}/active/${id}`,
      {},
      { headers: this.getHeaders() }
    );
  }
}
