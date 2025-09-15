import { Component, OnInit } from '@angular/core';
import { UserService } from '../../../Services/UserServices/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoleService } from '../../../Services/RoleServices/role.service';
import { HttpParams } from '@angular/common/http';
import { Role } from '../../../Models/role';

@Component({
  selector: 'app-user',
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent implements OnInit {
  users: any[] = [];
  currentPage = 1;
  pageSize = 10;
  totalRecords = 0;
  totalPages = 0;
  searchString = '';
  showModal = '';
  showEditModal = false;
  newUser = {
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    phoneNumber: '',
    password: '',
    dob: null,
  };
  selectedUser: any = {};
  allRoles: Role[] = [];
  selectedRoles: { [key: string]: boolean } = {};
  editFirstName = '';
  editLastName = '';
  editPhoneNumber = '';
  editDob = '';

  constructor(
    private userService: UserService,
    private roleService: RoleService // Inject RoleService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadAllRoles();
  }

  loadUsers(): void {
    this.userService
      .getUsersPaging(this.currentPage, this.pageSize, this.searchString)
      .subscribe((data) => {
        this.users = data.items;
        this.totalRecords = data.totalRecord;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);

        // Lấy role cho từng user
        this.users.forEach((user) => {
          this.roleService.getRoleByUserName(user.userName).subscribe(
            (roles) => {
              user.roles = roles; // Gán mảng role vào thuộc tính roles của user
            },
            (error) => {
              console.error(`Lỗi lấy role cho user ${user.userName}:`, error);
              user.roles = []; // Gán mảng rỗng nếu lỗi
            }
          );
        });
      });
  }

  loadAllRoles(): void {
    this.roleService.getAllRoles().subscribe(
      (roles) => {
        this.allRoles = roles; // Gán danh sách quyền từ API
        console.log(
          'so luong phan tu tong allRoles la ' + this.allRoles.length
        );
      },
      (error) => {
        console.error('Lỗi khi lấy danh sách quyền:', error);
      }
    );
  }

  onSearchChange(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  changePage(direction: string): void {
    if (direction === 'prev' && this.currentPage > 1) this.currentPage--;
    if (direction === 'next' && this.currentPage < this.totalPages)
      this.currentPage++;
    this.loadUsers();
  }

  changePageSize(): void {
    this.currentPage = 1;
    this.loadUsers();
  }

  openCreateUserModal(): void {
    this.newUser = {
      firstName: '',
      lastName: '',
      userName: '',
      email: '',
      phoneNumber: '',
      password: '',
      dob: null,
    };
    this.showModal = 'create';
  }

  createUser(): void {
    this.userService.createUser(this.newUser).subscribe(() => {
      this.closeModal();
      this.loadUsers();
    });
  }

  openEditUserModal(user: any): void {
    this.selectedUser = { ...user };
    this.editFirstName = user.firstName;
    this.editLastName = user.lastName;
    this.editPhoneNumber = user.phoneNumber || '';
    this.editDob = user.dob
      ? new Date(user.dob).toISOString().split('T')[0]
      : '';
    this.showEditModal = true;
  }

  updateUser(): void {
    const updatedUser = {
      ...this.selectedUser,
      firstName: this.editFirstName,
      lastName: this.editLastName,
      phoneNumber: this.editPhoneNumber,
      dob: this.editDob,
    };
    this.userService
      .updateUser(this.selectedUser.id, updatedUser)
      .subscribe(() => {
        this.closeEditModal();
        this.loadUsers();
      });
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedUser = {};
    this.editFirstName = '';
    this.editLastName = '';
    this.editPhoneNumber = '';
    this.editDob = '';
  }

  openAssignRolesModal(user: any): void {
    this.selectedUser = { ...user };
    this.selectedRoles = {};
    // Giả sử user.roles là Role[] hoặc string[], kiểm tra và gán đúng
    if (user.roles && Array.isArray(user.roles)) {
      user.roles.forEach((role: Role | string) => {
        // Nếu role là object Role, lấy roleName
        const roleName = typeof role === 'string' ? role : role.roleName;
        this.selectedRoles[roleName] = true;
      });
    }
    this.showModal = 'assignRoles';
  }

  assignRoles(): void {
    const role = Object.keys(this.selectedRoles).filter(
      (role) => this.selectedRoles[role]
    );
    console.log(this.selectedUser.userName);
    // this.userService
    //   .assignRolesToUser(this.selectedUser.userName, role)
    //   .subscribe(() => {
    //     this.closeModal();
    //     this.loadUsers();
    //   });

    //

    this.userService
      .assignRolesToUser(this.selectedUser.userName, role)
      .subscribe({
        next: () => {
          this.closeModal();
          this.loadUsers();
        },
        error: (err) => {
          this.closeModal();
          this.loadUsers();
        },
      });
  }

  closeModal(): void {
    this.showModal = '';
    this.selectedUser = {};
    this.selectedRoles = {};
  }

  showStatusModal = false;
  selectedUserForStatus: any = null;
  modalMessage = '';

  openActivateModal(user: any): void {
    this.selectedUserForStatus = user;
    this.modalMessage = `Bạn có muốn kích hoạt tài khoản của ${user.userName}?`;
    this.showStatusModal = true;
  }

  openDeactivateModal(user: any): void {
    this.selectedUserForStatus = user;
    this.modalMessage = `Bạn có muốn hủy kích hoạt tài khoản của ${user.userName}?`;
    this.showStatusModal = true;
  }

  confirmStatusChange(): void {
    if (this.selectedUserForStatus) {
      const isActivating = !this.selectedUserForStatus.isActive;
      this.userService
        .ActiveUser(this.selectedUserForStatus.userName)
        .subscribe(
          () => {
            this.selectedUserForStatus.isActive = isActivating;
            this.closeStatusModal();
            this.loadUsers();
          },
          (error) => {
            this.selectedUserForStatus.isActive = isActivating;
            this.closeStatusModal();
            this.loadUsers();
          }
        );
    }
  }
  closeStatusModal(): void {
    this.showStatusModal = false;
    this.selectedUserForStatus = null;
    this.modalMessage = '';
  }
}
