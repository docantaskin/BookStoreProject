import { Component, inject } from '@angular/core';
import { AuthService} from '@abp/ng.core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule] // burada CommonModule ve RouterModule eklendi
})
export class HomeComponent {
  private authService = inject(AuthService);

  get hasLoggedIn(): boolean {
    return this.authService.isAuthenticated;
  }
   moreFromABP = [
    { name: 'Latest Release Logs', link: 'https://github.com/abpframework/abp/releases' },
    { name: 'Video Courses', link: 'https://abp.io/video-courses/essentials' },
    { name: 'Samples', link: 'https://abp.io/docs/latest/Samples/Index' },
    { name: 'Books', link: 'https://abp.io/books' },
    { name: 'FAQ', link: 'https://abp.io/faq' }
  ];
  socialMedia = [
    { name: 'X.com', link: 'https://twitter.com/abpframework', icon: 'assets/images/getting-started/twitter.svg' },
    { name: 'Discord', link: 'https://abp.io/community/discord', icon: 'assets/images/getting-started/discord.svg' },
    { name: 'Stack Overflow', link: 'https://stackoverflow.com/questions/tagged/abp', icon: 'assets/images/getting-started/stack-overflow.svg' },
    { name: 'YouTube', link: 'https://www.youtube.com/@Volosoft', icon: 'assets/images/getting-started/youtube.svg' },
    { name: 'Instagram', link: 'https://www.instagram.com/abpframework/', icon: 'assets/images/getting-started/instagram.svg' }
  ];

  login() {
    this.authService.navigateToLogin();
  }
}
