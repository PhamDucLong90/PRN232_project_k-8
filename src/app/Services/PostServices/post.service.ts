import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../AuthServices/auth.service';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = 'http://localhost:5046/api/admin/post';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    return new HttpHeaders()
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json');
  }

  getPostsPaging(
    currentPage: number,
    pageSize: number,
    searchString: string
  ): Observable<any> {
    let params = new HttpParams()
      .set('currentPage', currentPage.toString())
      .set('pageSize', pageSize.toString());
    if (searchString) {
      params = params.set('searchString', encodeURIComponent(searchString));
    }
    return this.http.get<any>(`${this.apiUrl}/pagging`, {
      headers: this.getHeaders(),
      params,
    });
  }

  updatePostStatus(id: string, status: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/status?id=${id}&status=${status}`,
      { headers: this.getHeaders() }
    );
  }
}
