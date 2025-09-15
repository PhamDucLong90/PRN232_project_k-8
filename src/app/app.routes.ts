import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './Views/Layout/auth-layout/auth-layout.component';
import { DefaultLayoutComponent } from './Views/Layout/default-layout/default-layout.component';

import { RegisterComponent } from './Views/Auth/register/register.component';
import { Page404Component } from './Views/Auth/page404/page404.component';
import { Page500Component } from './Views/Auth/page500/page500.component';
import { LoginComponent } from './Views/Auth/login/login.component';
import { RoleComponent } from './Views/Content/role/role/role.component';
import { UserComponent } from './Views/Content/user/user.component';
import { PostCategoriesComponent } from './Views/Content/post-categories/post-categories.component';
import { PostComponent } from './Views/Content/post/post.component';

export const AUTH_ROUTES: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '404', component: Page404Component },
  { path: '500', component: Page500Component },
  { path: '', redirectTo: 'login', pathMatch: 'full' }, // Mặc định vào login nếu /auth
];

export const Role_ROUTES: Routes = [
  { path: 'role', component: RoleComponent },
  { path: 'manage-users', component: UserComponent },
  { path: 'post-categories', component: PostCategoriesComponent },
  { path: 'post', component: PostComponent },

  // { path: '', redirectTo: 'login', pathMatch: 'full' }, // Mặc định vào login nếu /auth
];

export const routes: Routes = [
  {
    path: 'dashboard',
    component: DefaultLayoutComponent,
    children: Role_ROUTES,
  },
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: AUTH_ROUTES,
  },
];
