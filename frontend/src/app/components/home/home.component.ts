import { Component } from '@angular/core';
import { ApiService, Story } from '../../services/api.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  username: string = '';
  stories: Story[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  constructor(private apiService: ApiService) { }

  fetchStories() {
    if (!this.username) return;

    this.isLoading = true;
    this.error = null;
    this.stories = [];

    // Basic extraction if full URL is pasted
    if (this.username.includes('instagram.com/')) {
      const parts = this.username.split('/');
      // Handle cases like https://www.instagram.com/username/ or https://instagram.com/username
      // Simple logic: find part after instagram.com/
      const index = parts.findIndex(p => p.includes('instagram.com'));
      if (index !== -1 && parts[index + 1]) {
        this.username = parts[index + 1];
      }
    }

    this.apiService.getStories(this.username).subscribe({
      next: (data) => {
        this.stories = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = err.error?.error || 'Failed to fetch stories. Account might be private or API limited.';
        this.isLoading = false;
      }
    });
  }

  download(story: Story) {
    const filename = `story-${this.username}-${story.id}.${story.type === 'video' ? 'mp4' : 'jpg'}`;
    this.apiService.downloadMedia(story.url, filename);
  }
}
