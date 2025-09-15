import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../../Services/PostServices/post.service';

@Component({
  selector: 'app-post',
  imports: [CommonModule, FormsModule],
  templateUrl: './post.component.html',
  styleUrl: './post.component.css',
})
export class PostComponent implements OnInit {
  posts: any[] = [];
  totalRecords = 0;
  currentPage = 1;
  pageSize = 10;
  searchString = '';
  totalPages = 1;
  showModal = '';
  modalMessage = '';
  selectedPost: any = null;

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postService
      .getPostsPaging(this.currentPage, this.pageSize, this.searchString)
      .subscribe(
        (data: any) => {
          console.log('API Response:', data); // Debug dữ liệu từ API
          this.posts = data.items || [];
          this.totalRecords = data.totalRecord || this.posts.length;
          this.currentPage = data.currentPage || this.currentPage;
          this.totalPages =
            data.totalPages || Math.ceil(this.totalRecords / this.pageSize);
        },
        (error) => {
          console.error('Lỗi tải bài viết:', error);
          this.posts = [];
        }
      );
  }

  onSearchChange(): void {
    this.currentPage = 1;
    this.loadPosts();
  }

  changePage(action: 'prev' | 'next'): void {
    if (action === 'prev' && this.currentPage > 1) this.currentPage--;
    if (action === 'next' && this.currentPage < this.totalPages)
      this.currentPage++;
    this.loadPosts();
  }

  changePageSize(): void {
    this.currentPage = 1;
    this.loadPosts();
  }

  openStatusModal(post: any, status: string): void {
    this.selectedPost = { ...post };
    this.showModal = 'status';
    this.modalMessage = `Bạn có muốn ${
      status === 'accept' ? 'chấp nhận' : 'từ chối'
    } bài viết "${post.name}"?`;
  }

  confirmAction(status: string): void {
    if (this.selectedPost && this.showModal === 'status') {
      this.postService
        .updatePostStatus(this.selectedPost.postId, status)
        .subscribe(
          () => {
            this.closeModal();
            this.loadPosts();
          },
          (error) => {
            this.closeModal();
            this.loadPosts();
            console.error(`Lỗi cập nhật trạng thái ${status}:`, error);
          }
        );
    }
  }

  closeModal(): void {
    this.showModal = '';
    this.selectedPost = null;
    this.modalMessage = '';
  }
}
