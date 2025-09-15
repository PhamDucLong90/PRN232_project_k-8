import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-default-layout',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.css'],
})
export class DefaultLayoutComponent implements OnInit {
  selectedMenu: string | null = null;
  currentRoute: string = '';

  constructor(private router: Router) {
    // Theo dõi thay đổi route
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = event.urlAfterRedirects;
        this.updateMenuState();
      }
    });
  }

  ngOnInit() {
    // Đặt route ban đầu
    this.currentRoute = this.router.url;
    this.updateMenuState();
  }

  private updateMenuState() {
    // Cập nhật selectedMenu dựa trên route
    if (
      this.currentRoute.includes('/dashboard/overview') ||
      this.currentRoute.includes('/dashboard/reports')
    ) {
      this.selectedMenu = 'dashboard';
    } else if (
      this.currentRoute.includes('/dashboard/manage-users') ||
      this.currentRoute.includes('/dashboard/role')
    ) {
      this.selectedMenu = 'users';
    } else if (
      this.currentRoute.includes('/dashboard/post-categories') ||
      this.currentRoute.includes('/dashboard/post')
    ) {
      this.selectedMenu = `content`; // Settings không có submenu
    } else {
      this.selectedMenu = null;
    }
  }

  toggleMenu(menu: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    // Nếu menu đã được chọn, đóng nó
    if (this.selectedMenu === menu) {
      this.selectedMenu = null;
    } else {
      // Mở menu mới
      this.selectedMenu = menu;
    }
  }

  navigateTo(path: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();

    // Điều hướng đến path
    this.router.navigate([`/dashboard/${path}`]);
  }

  logout() {
    // Xóa token và redirect về login
    localStorage.removeItem('token1');
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    this.router.navigate(['/auth/login']);
  }
}
