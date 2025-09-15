import { Component, OnInit } from '@angular/core';
import { PostCategoryService } from '../../../Services/PostCategoryServices/post-category.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-categories',
  imports: [CommonModule, FormsModule],
  templateUrl: './post-categories.component.html',
  styleUrl: './post-categories.component.css',
})
export class PostCategoriesComponent implements OnInit {
  categories: any[] = [];
  totalRecords = 0;
  currentPage = 1;
  pageSize = 10; // Mặc định là 10 theo select
  searchString = '';
  totalPages = 1;
  showModal = '';
  modalMessage = '';
  selectedCategory: any = null;
  newCategory: any = {
    name: '',
    parentId: '',
    parentName: '',
    isActive: true,
    sortOrder: 0,
  };
  updateCategory: any = {
    name: '',
    slug: '',

    isActive: true,
    sortOrder: 0,
  };

  constructor(private postCategoryService: PostCategoryService) {}

  //danh sacsh tatas ca cac muc
  allCategories: any[] = []; // Danh sách tất cả danh mục cho dropdown

  ngOnInit(): void {
    this.loadCategories();
    this.loadAllCategories(); // Tải danh sách tất cả danh mục
  }

  loadAllCategories(): void {
    this.postCategoryService.getCategoryById('all').subscribe(
      (data: any) => {
        this.allCategories = data || [];
        console.log(
          'so phan tu tronng allcategory la ' + this.allCategories.length
        );
      },
      (error) => console.error('Lỗi tải tất cả danh mục:', error)
    );
  }
  loadCategories(): void {
    this.postCategoryService
      .getCategories(this.currentPage, this.pageSize, this.searchString)
      .subscribe(
        (data: any) => {
          console.log('API Response:', data); // Debug dữ liệu từ API
          this.categories = data.items || [];
          this.totalRecords = data.totalRecord || this.categories.length;
          this.currentPage = data.currentPage || this.currentPage;
          this.totalPages =
            data.totalPages || Math.ceil(this.totalRecords / this.pageSize);
        },
        (error) => {
          console.error('Lỗi tải danh mục:', error);
          this.categories = []; // Đặt lại mảng rỗng nếu có lỗi
        }
      );
  }

  onSearchChange(): void {
    this.currentPage = 1; // Reset về trang 1 khi tìm kiếm
    this.loadCategories();
  }

  changePage(action: 'prev' | 'next'): void {
    if (action === 'prev' && this.currentPage > 1) this.currentPage--;
    if (action === 'next' && this.currentPage < this.totalPages)
      this.currentPage++;
    this.loadCategories();
  }

  changePageSize(): void {
    this.currentPage = 1; // Reset về trang 1 khi thay đổi kích thước trang
    this.loadCategories();
  }

  openCreateUserModal(): void {
    this.newCategory = {
      name: '',

      parentName: '',
      isActive: true,

      sortOrder: 0,
    };
    this.showModal = 'create';
    this.modalMessage = 'Bạn có muốn tạo danh mục mới?';
  }

  openEditUserModal(category: any): void {
    this.selectedCategory = { ...category };
    this.updateCategory = {
      name: category.name,
      slug: category.slug,

      IsActive: category.isActive,
      SortOrder: category.sortOrder,
    };
    this.showModal = 'update';
    this.modalMessage = `Bạn có muốn cập nhật danh mục ${category.Name}?`;
  }

  openActivateModal(category: any): void {
    this.selectedCategory = { ...category };
    this.showModal = 'activate';
    this.modalMessage = `Bạn có muốn kích hoạt danh mục ${category.Name}?`;
  }

  openDeactivateModal(category: any): void {
    this.selectedCategory = { ...category };
    this.showModal = 'deactivate';
    this.modalMessage = `Bạn có muốn hủy kích hoạt danh mục ${category.name}?`;
  }

  confirmAction(): void {
    if (this.showModal === 'create') {
      // Lấy posCategoryId từ dropdown
      const selectedParent = this.allCategories.find(
        (cat) => cat.name === this.newCategory.parentId
      );
      this.newCategory.parentId = selectedParent
        ? selectedParent.posCategoryId
        : null;
      this.postCategoryService.createCategory(this.newCategory).subscribe(
        () => {
          this.closeModal();
          this.loadCategories();
        },
        (error) => {
          this.closeModal();
          this.loadCategories();
        }
      );
    } else if (this.showModal === 'update' && this.selectedCategory) {
      this.postCategoryService
        .updateCategory(
          this.selectedCategory.posCategoryId,
          this.updateCategory
        )
        .subscribe(
          () => {
            this.closeModal();
            this.loadCategories();
          },
          (error) => {
            this.closeModal();
            this.loadCategories();
          }
        );
    } else if (
      this.showModal === 'activate' ||
      this.showModal === 'deactivate'
    ) {
      if (this.selectedCategory) {
        this.postCategoryService
          .activeCategory(this.selectedCategory.posCategoryId)
          .subscribe(
            () => {
              this.closeModal();
              this.loadCategories();
            },
            (error) => {
              this.closeModal();
              this.loadCategories();
            }
          );
      }
    }
  }

  closeModal(): void {
    this.showModal = '';
    this.selectedCategory = null;
    this.modalMessage = '';
  }
}
