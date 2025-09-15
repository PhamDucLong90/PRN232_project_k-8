import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RoleService } from '../../../../Services/RoleServices/role.service';
import { Role } from '../../../../Models/role';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-role',
  imports: [CommonModule, FormsModule],
  templateUrl: './role.component.html',
  styleUrl: './role.component.css',
})
export class RoleComponent implements OnInit {
  roles: Role[] = [];
  showCreateModal = false;
  showPermissionModal = false;
  newRoleName = '';
  newDisplayName = '';
  selectedRole: Role | null = null; // Thay any bằng Role | null
  selectedPermissions: string[] = [];
  allPermissions: string[] = [];
  currentPermissions: string[] = [];
  notification: string | null = null;

  //new
  showEditModal = false; // Thêm biến cho modal sửa
  editRole: Role | null = null;
  editRoleName = ''; // Biến cho tên vai trò khi sửa
  editDisplayName = ''; // Biến cho tên hiển thị khi sửa

  constructor(private roleService: RoleService) {}

  ngOnInit() {
    this.loadRoles();
  }

  //load role
  loadRoles() {
    this.roleService.getAllRoles().subscribe({
      next: (roless) => {
        this.roles = roless;

        //   console.log('có kết nối được api');
      },
      error: (err) => console.error('không kết nối được api', err),
    });
  }

  //kiêm tra xem có permission hiện tại không
  hasPermission(permission: string): boolean {
    return this.roleService.hasPermission(permission);
  }

  //nhấn button  tạo role
  createRole() {
    this.roleService
      .createRole({
        roleName: this.newRoleName,
        displayName: this.newDisplayName,
      })
      .subscribe({
        next: () => {
          //  this.defaultLayout.showNotification('Tạo role thành công');
          this.loadRoles();
          this.closeCreateModal();
        },
        error: (err) => console.error('Lỗi khi tạo role', err),
      });
  }

  //mở của sổ create
  openCreateModal() {
    this.showCreateModal = true;
  }

  //đóng cửa sổ create
  closeCreateModal() {
    this.showCreateModal = false;
    this.newRoleName = '';
    this.newDisplayName = '';
  }

  //nút edit role
  updateRole() {
    if (this.editRole) {
      this.roleService
        .updateRole(this.editRole.roleName, {
          roleName: this.editRoleName,
          displayName: this.editDisplayName,
        })
        .subscribe({
          next: () => {
            this.loadRoles();
            this.closeEditModal();
          },
          error: (err) => console.error('Lỗi khi cập nhật role', err),
        });
    }
  }

  //mo nut edit
  openEditModal(role: Role) {
    this.editRole = role;
    this.editRoleName = role.roleName;
    this.editDisplayName = role.displayName || '';
    this.showEditModal = true;
  }

  //dong nut edit
  closeEditModal() {
    this.showEditModal = false;
    this.editRole = null;
    this.editRoleName = '';
    this.editDisplayName = '';
  }

  //mở button assign role
  openPermissionModal(role: any) {
    this.selectedRole = role;

    // Lấy permissions của role
    this.roleService.getRolePermissions(role.roleName).subscribe({
      next: (data) => {
        this.selectedPermissions = data; // Permissions hiện tại
        this.currentPermissions = [...data]; // Sao chép để theo dõi thay đổi
      },
      error: (err) => console.error('không lấy được permission của role', err),
    });

    // Lấy tất cả permissions
    this.roleService.getAllPermssion().subscribe({
      next: (data) => {
        this.allPermissions = data; // Tất cả permissions
      },
      error: (err) => console.error('không lấy được all permissions', err),
    });

    this.showPermissionModal = true;
  }

  // Toggle checkbox (thêm/xóa permission)
  togglePermission(perm: string) {
    const index = this.currentPermissions.indexOf(perm);
    if (index > -1) {
      this.currentPermissions.splice(index, 1); // Xóa nếu đã có
    } else {
      this.currentPermissions.push(perm); // Thêm nếu chưa có
    }
    console.log('Current permissions:', this.currentPermissions);
  }

  // Gán quyền (gửi yêu cầu cập nhật)
  assignPermissionsForRole() {
    if (this.selectedRole) {
      const roleName = this.selectedRole.roleName;
      console.log('role dang chon la ' + roleName);
      const permissionsToUpdate = this.currentPermissions || []; // Đảm bảo không null
      console.log('permissonToUpdate:', permissionsToUpdate); // Log mảng
      this.roleService
        .assignPermissions(roleName, permissionsToUpdate)
        .subscribe({
          next: () => {
            this.selectedPermissions = [...permissionsToUpdate];
            this.notification = 'Phân quyền thành công!';
            setTimeout(() => (this.notification = null), 3000);
            this.closePermissionModal();
          },
          error: (err) => {
            console.error('Lỗi khi cập nhật permission:', err);
            this.notification = 'Lỗi khi phân quyền!';
            setTimeout(() => this.notification, 3000);
          },
        });
    }
  }

  // Đóng modal
  closePermissionModal() {
    this.showPermissionModal = false;
    this.selectedRole = null;
    this.currentPermissions = []; // Reset khi đóng modal
  }

  showNotification(message: string) {
    this.notification = message;
    setTimeout(() => (this.notification = null), 3000); // Tự động ẩn sau 3 giây
  }
}
