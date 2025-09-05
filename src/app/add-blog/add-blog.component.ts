import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators,} from '@angular/forms';
import { Router } from '@angular/router';
import { BlogsService } from '../blogs.service';
import { QuillModule } from 'ngx-quill';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-blog',
  standalone: true,
  imports: [CommonModule, QuillModule, ReactiveFormsModule],
  templateUrl: './add-blog.component.html',
  styleUrl: './add-blog.component.css',
})

export class AddBlogComponent implements OnInit {
  
  blogForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private blogService: BlogsService
  ) {
    this.blogForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      urlToImage: ['', Validators.required],
      author: ['', Validators.required],
      publishedAt: [new Date().toISOString(), Validators.required],
      content: ['', Validators.required],
      url: ['', Validators.required],
      source: this.fb.group({
        id: [''],
        name: [''],
      }),
    });
  }

  articleId: string = '';

  ngOnInit(): void {
    const params = this.router.routerState.snapshot.root.queryParams;
    this.articleId = params['id'] || '';
    this.populateFields();
  }

  get source() {
    return this.blogForm.get('source') as FormGroup;
  }

  populateFields(): void {
    const article = this.blogService.blogData.filter(
      (ele: any) => ele.source.id == this.articleId
    );
    if (article.length) {
      this.blogForm.patchValue({
        title: article[0].title,
        description: article[0].description,
        urlToImage: article[0].urlToImage,
        author: article[0].author,
        publishedAt: article[0].publishedAt,
        content: article[0].content,
        url: article[0].url,
        source: {
          id: article[0].source.id,
          name: article[0].source.name,
        },
      });
    }
  }

  onSubmit() {
    if (this.blogForm.invalid) {
      alert('Please fill in all required fields.');
      return;
    }

    const blogData = this.blogForm.value;
    const uniqueId = this.articleId
      ? this.articleId
      : `${blogData.author}-${Date.now()}`.replace(/\s+/g, '-');

    blogData.source.id = uniqueId;
    blogData.source.name = blogData.author;

    this.blogService.addBlog(blogData).subscribe(
      () => {
        alert('Blog added successfully!');
        this.router.navigate(['/blog']);
      },
      (error) => {
        alert('Failed to add blog. Please try again.');
        console.error('Error:', error);
      }
    );
  }

  cancel() {
    this.router.navigate(['/']);
  }
}
