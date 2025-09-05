import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
})
export class HeroComponent {
  heroTitle = 'Blogster – Your Voice, Your Stories';
  heroDescription =
    'Welcome to Blogster, the home for storytellers, thinkers, and creators. Share your ideas, experiences, and insights with a community that values your words. From personal diaries to professional guides, Blogster is where your content finds its audience.';

  trustedCompanies = [
    { name: 'Medium', logo: 'assets/icons8-medium.svg' },
    { name: 'WordPress', logo: 'assets/icons8-wordpress.svg' },
    { name: 'Blogger', logo: 'assets/icons8-blogger.svg' },
    { name: 'Substack', logo: 'assets/icons8-substack.svg' },
    { name: 'Tumblr', logo: 'assets/icons8-tumblr.svg' },
    { name: 'Wix', logo: 'assets/icons8-wix.svg' },
  ];

  statistics = [
    { label: 'Year of Launch', value: '2025' },
    { label: 'Active Bloggers', value: '12K+' },
    { label: 'Articles Published', value: '85K+' },
    { label: 'Monthly Readers', value: '500K+' },
    { label: 'Countries Reached', value: '80+' },
    { label: 'Categories Covered', value: '50+' },
    { label: 'Average Read Time', value: '5 mins' },
    { label: 'Community Groups', value: '300+' },
    { label: 'Reader Engagement', value: '92%' },
  ];

  coreServices = [
    {
      id: 'writing-tools',
      title: 'Powerful Writing Tools',
      description:
        'Craft your stories with our distraction-free editor. Add images, code snippets, and videos seamlessly to bring your posts to life.',
      tags: [
        'Rich Text Editor',
        'Media Uploads',
        'Code Blocks',
        'Draft Mode',
        'Preview Before Publish',
        'Custom Formatting',
      ],
    },
    {
      id: 'seo-boost',
      title: 'SEO Optimization',
      description:
        'Make your blogs discoverable with built-in SEO tools and keyword suggestions to help you rank higher in search results.',
      tags: [
        'Keyword Suggestions',
        'Meta Descriptions',
        'SEO Score',
        'Alt Text for Images',
        'Custom Slugs',
        'Google Indexing',
      ],
    },
    {
      id: 'monetization',
      title: 'Monetization Options',
      description:
        'Earn from your writing through subscriptions, sponsorships, and ad revenue programs directly within Blogster.',
      tags: [
        'Ad Revenue',
        'Subscription Plans',
        'Sponsored Content',
        'Affiliate Links',
        'Donations',
        'Analytics',
      ],
    },
    {
      id: 'community',
      title: 'Engage with Readers',
      description:
        'Interact with your audience through comments, polls, and newsletters to grow your loyal readership.',
      tags: [
        'Comments',
        'Likes & Shares',
        'Reader Polls',
        'Newsletters',
        'Follower System',
        'Direct Messaging',
      ],
    },
    {
      id: 'themes',
      title: 'Custom Themes',
      description:
        'Give your blog a unique personality with customizable templates, layouts, and typography.',
      tags: [
        'Theme Library',
        'Custom CSS',
        'Header & Footer Control',
        'Dark/Light Mode',
        'Responsive Design',
        'Drag & Drop Layout',
      ],
    },
    {
      id: 'analytics',
      title: 'Detailed Analytics',
      description:
        'Track your blog’s growth with in-depth analytics to understand your audience better.',
      tags: [
        'Page Views',
        'Read Time',
        'Traffic Sources',
        'Top Articles',
        'Device Stats',
        'Geo Analytics',
      ],
    },
    {
      id: 'multi-author',
      title: 'Multi-Author Support',
      description:
        'Collaborate with other writers by creating a multi-author blog and managing roles with ease.',
      tags: [
        'Author Roles',
        'Team Management',
        'Co-Editing',
        'Content Approval',
        'Shared Drafts',
        'Contributor Profiles',
      ],
    },
    {
      id: 'mobile-app',
      title: 'Mobile Friendly',
      description:
        'Write, edit, and publish your blogs from anywhere using our fully responsive platform or mobile app.',
      tags: [
        'Responsive Design',
        'Mobile App',
        'Offline Drafts',
        'Quick Publish',
        'Push Notifications',
        'Image Optimization',
      ],
    },
    {
      id: 'content-discovery',
      title: 'Content Discovery',
      description:
        'Get discovered by new readers with our trending, recommended, and category-based article feeds.',
      tags: [
        'Trending Articles',
        'Category Feeds',
        'Recommended Reads',
        'Hashtags',
        'Search Functionality',
        'Reader Profiles',
      ],
    },
  ];

  activeServiceTab = 'writing-tools';
}
