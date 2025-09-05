import { RouterModule, Routes } from '@angular/router';
import { BlogComponent } from './blog/blog.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { HeroComponent } from './hero/hero.component';
import { BlogDetailComponent } from './blog-detail/blog-detail.component';
import { UserloginComponent } from './userlogin/userlogin.component';
import { AddBlogComponent } from './add-blog/add-blog.component';
import { NotFoundComponent } from './404/404.component';
import { authGuard } from './auth.guard';
import { AboutComponent } from './about/about.component';


export const routes: Routes = [
    { path: 'blog', component: BlogComponent },
    { path: 'header', component: HeaderComponent },
    { path: 'footer', component: FooterComponent },
    { path: 'blog/:id', component: BlogDetailComponent },
    { path: 'login', component: UserloginComponent },
    {path: 'about', component: AboutComponent},
    { path: 'add-blog', component: AddBlogComponent, canActivate: [authGuard] },
    { path: 'add-blog/:blogId', component: AddBlogComponent, canActivate: [authGuard] },
    { path: '', component: HeroComponent },
    {path: '**', component: NotFoundComponent}
];

export const AppRoutingModule = RouterModule.forRoot(routes, {
  scrollPositionRestoration: 'enabled' 
});
