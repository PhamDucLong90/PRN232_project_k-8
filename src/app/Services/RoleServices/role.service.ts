import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { authenResult } from '../../Models/authen-result';
import { Observable } from 'rxjs';
import { AuthService } from '../AuthServices/auth.service';
import { Role } from '../../Models/role';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  // url cơ sở của API
  private apiUrl = 'http://localhost:5046/api/admin/role';

  // inject dependency HttpClient, một services có sẵn của angular
  constructor(private http: HttpClient, private authService: AuthService) {}

  //lấy tất cả các role
  getAllRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.apiUrl}/allRole`, {
      headers: this.getHeaders(),
    });
  }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken(); // Lấy token từ AuthService
    // console.log('gia tri cua token la ' + token);
    return new HttpHeaders()
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json');
  }

  //lấy tất cả các permission theo roleName
  getRolePermissions(roleName: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/claimsRole/${roleName}`, {
      headers: this.getHeaders(),
    });
  }

  //http://localhost:5046/api/admin/role/allPermision
  //lấy tất cả các permission trong hệ thống
  getAllPermssion(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/allPermision`, {
      headers: this.getHeaders(),
    });
  }

  //lấy role của 1 user
  getRoleByUserName(userName: string): Observable<string[]> {
    return this.http.get<string[]>(
      `${this.apiUrl}/getRoleByName?userName=${userName}`,
      {
        headers: this.getHeaders(),
      }
    );
  }

  //tạo mới 1 role
  createRole(role: Role): Observable<any> {
    return this.http.post(this.apiUrl, role, { headers: this.getHeaders() });
  }

  //update role
  updateRole(roleName: string, roleDto: Role): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${roleName}`, roleDto, {
      headers: this.getHeaders(),
    });
  }

  // update permission cho role
  assignPermissions(
    roleName: string,
    selectedPermissions: string[]
  ): Observable<any> {
    console.log(
      'chieu dai cua selectedPermissions là ' + selectedPermissions.length
    );
    return this.http.post(
      `${this.apiUrl}/assign-permissions/${roleName}`,
      selectedPermissions,
      { headers: this.getHeaders() }
    );
  }

  //tìm xem token có permission này hay không ?
  hasPermission(permission: string): boolean {
    const permissions = this.authService.getPermissions(); // Lấy permissions từ token
    // console.log('so phan tu trong permisson là ' + permissions.length);
    return permissions.includes(permission);
  }
}
