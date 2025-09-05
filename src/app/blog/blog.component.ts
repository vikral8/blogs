import { Component, OnInit } from '@angular/core';
import { BlogsService } from '../blogs.service';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({              
  selector: 'app-blog', 
  standalone: true, 
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './blog.component.html',     
  styleUrl: './blog.component.css'           
})
export class BlogComponent implements OnInit {
  blogList: any[] = [];
  subscription: Subscription[] = [];  
  isUserLoggedIn: boolean = false;

  constructor(private blogsService: BlogsService, private router: Router) {} 

  ngOnInit(): void {
    this.checkUserLogin();
    this.loadAllBlogs();
    window.addEventListener('userLoggedIn', () => this.checkUserLogin()); 
  }

  checkUserLogin(): void {
    const user = localStorage.getItem('loggedInUser');
    this.isUserLoggedIn = !!user;                 
  }

  loadAllBlogs(): void {
    this.subscription.push(this.blogsService.getAllBlogs().subscribe((res) => {
      let storedBlogs = JSON.parse(localStorage.getItem('userBlogs') || '[]');
      this.blogList = typeof res.articles == 'object' ? Object.values(res.articles) : [...res.articles]; 
      this.blogsService.blogData = this.blogList as any;
    }));
  }
  

  addNewBlog(): void {
    if (this.isUserLoggedIn) {
      this.router.navigate(['/add-blog']);
    } else {
      this.router.navigate(['/login'], { queryParams: { redirectTo: '/add-blog' } });
    }
  }

  truncateText(text: string, wordLimit: number): string {
    if (!text) return '';
    const words = text.split(' ');
    return words.length > wordLimit ? words.slice(0, wordLimit).join(' ') + '...' : text;
  }

  ngOndestroy(): void {
    this.subscription.forEach(sub => sub.unsubscribe());
  }

  editBlog(event: Event, articleId: string) {
  this.router.navigate(['/add-blog'], { queryParams: { id: articleId } });
  }
  
  deleteBlog(blogId: string): void {
    if (!confirm('Are you sure you want to delete this blog?')) {
      return;
    }
  
    this.blogsService.deleteBlog(blogId).subscribe(
      () => {
        this.blogList = this.blogList.filter(blog => blog.source.id !== blogId);
        alert('Blog deleted successfully!');
      },
      (error) => {
        console.error('Error deleting blog:', error); 
        alert('Failed to delete the blog. Please try again.');
      }
    );
  }
  
  likeBlog(blogId: string): void {
    const blog = this.blogList.find((blog) => blog?.source?.id === blogId);
  
    if (blog) {
      const newLikeCount = (blog.likeCount || 0) + 1;
  
      this.blogsService.updateBlogLikes(blogId, newLikeCount).subscribe(
        () => {
          blog.likeCount = newLikeCount;
          console.log('Blog liked successfully!');
        },
        (error) => {
          console.error('Error updating likes:', error);
        }
      );
    } else {
      console.warn('Blog not found or missing ID:', blogId);
    }
  }
  

  toggleCommentSection(article: any): void {
    article.showComments = !article.showComments;
  }

   addComment(blogId: string, commentText: string): void {
    if (!this.isUserLoggedIn || !commentText.trim()) return;

    const blog = this.blogList.find(b => b.source.id === blogId);
    if (blog) {
      blog.comments.push({ user: localStorage.getItem('loggedInUser'), text: commentText });
      blog.newComment = ''; 
      
    }
  }
  

}
