import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { BlogsService } from '../blogs.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-detail',
  templateUrl: './blog-detail.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrls: ['./blog-detail.component.css'],
})
export class BlogDetailComponent implements OnInit {
  blog: any;
  blogId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private blogsService: BlogsService
  ) {}

  ngOnInit(): void {
    const blogId = this.route.snapshot.paramMap.get('id');
    this.blogsService.getAllBlogs().subscribe((res) => {
      this.blog = res.articles.filter(
        (blog: any) => blog.source?.id === blogId
      );
    });
  }
  goBack(): void {
    if (this.router) {
      this.router.navigate(['/blog']);
    }
  }
}
