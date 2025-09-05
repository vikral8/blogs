import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogsService {
  private apiUrl = 'https://newsapi.org/v2/everything';
  private fireUrl = 'https://blogs-45b96-default-rtdb.firebaseio.com';
  private apiKey = '3697121c3ab44af78df86a2c60b44e5b';
  blogData: any[] = [];

  constructor(private http: HttpClient) {}

  getAllBlogs(): Observable<any> {
    return this.http.get<any>(`${this.fireUrl}/.json`);
  }

  addBlog(blogData: any): Observable<any> {
    const existingBlogIndex = this.blogData.findIndex(
      (blog) => blog.source.id === blogData.source.id
    );
    if (existingBlogIndex !== -1) {
      this.blogData[existingBlogIndex] = blogData;
    } else {
      this.blogData.unshift(blogData);
    }
    return this.http.put<any>(`${this.fireUrl}/articles.json`, this.blogData);
  }

  // getBlogById(blogId: string): Observable<any> {
  //   return this.http.get<any>(`${this.fireUrl}/articles/${blogId}.json`);
  // }

  deleteBlog(blogId: string): Observable<any> {
    return this.http
      .get<{ [key: string]: any }>(`${this.fireUrl}/articles.json`)
      .pipe(
        map((blogs) => {
          if (!blogs) return of(null);
          const updatedBlogs = Object.values(blogs)
            .filter((blog) => blog.source.id !== blogId)
            .map((blog, index) => ({ ...blog, id: index }));
          const reindexedBlogs = updatedBlogs.reduce((acc, blog, index) => {
            acc[index] = blog;
            return acc;
          }, {} as { [key: string]: any });
          return this.http.put(`${this.fireUrl}/articles.json`, reindexedBlogs);
        }),
        switchMap((updateRequest) => updateRequest)
      );
  }

  updateBlogLikes(blogId: string, likeCount: number): Observable<any> {
    return this.http
      .get<{ [key: string]: any }>(`${this.fireUrl}/articles.json`)
      .pipe(
        map((blogs) => {
          if (!blogs) {
            throw new Error('No blogs found');
          }
          const blogKey = Object.keys(blogs).find(
            (key) => blogs[key]?.source?.id === blogId
          );
          if (!blogKey) {
            throw new Error(`Blog with ID ${blogId} not found`);
          }
          const url = `${this.fireUrl}/articles/${blogKey}.json`;
          const updatedData = {
            ...blogs[blogKey],
            likeCount: likeCount,
          };
          return this.http.put(url, updatedData);
        }),
        switchMap((updateRequest) => updateRequest)
      );
  }
}
