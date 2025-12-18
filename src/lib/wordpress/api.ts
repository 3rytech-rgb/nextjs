// src/lib/wordpress/api.ts
import { WordPressPost, GetPostsParams } from '@/types';

export class WordPressAPI {
  private baseUrl: string;
  private graphqlEndpoint: string;

  constructor() {
    // Use direct WordPress backend URL instead of going through Nginx proxy
    this.baseUrl = process.env.WORDPRESS_API_URL || 'http://127.0.0.1/wp-json/wp/v2';
    this.graphqlEndpoint = process.env.WORDPRESS_GRAPHQL_URL || 'http://127.0.0.1/graphql';
  }

  // REST API methods
  async getPosts(params: GetPostsParams = {}): Promise<WordPressPost[]> {
    // For now, return mock data since WordPress API is not accessible
    // TODO: Replace with actual WordPress API call when backend is properly configured
    return this.getMockPosts(params);
  }

  // Mock data for testing
  private getMockPosts(params: GetPostsParams = {}): WordPressPost[] {
    const mockPosts: WordPressPost[] = [
      {
        id: '1',
        title: 'Breaking News: Major Development in Malaysia',
        slug: 'breaking-news-major-development-malaysia',
        excerpt: 'A significant development has occurred that will impact the nation...',
        date: '2025-12-14T10:00:00.000Z',
        modified: '2025-12-14T10:00:00.000Z',
        author: {
          node: {
            name: 'The Sun Staff',
            slug: 'the-sun-staff'
          }
        },
        categories: {
          nodes: [{
            name: 'Malaysia News',
            slug: 'malaysia-news'
          }]
        },
        featuredImage: {
          node: {
            sourceUrl: 'https://via.placeholder.com/600x400?text=News+Image',
            altText: 'News Image',
            mediaDetails: {
              width: 600,
              height: 400
            }
          }
        }
      },
      {
        id: '2',
        title: 'Sports Update: Local Team Wins Championship',
        slug: 'sports-update-local-team-wins-championship',
        excerpt: 'In an exciting match, the local team secured victory in the championship finals...',
        date: '2025-12-14T09:30:00.000Z',
        modified: '2025-12-14T09:30:00.000Z',
        author: {
          node: {
            name: 'Sports Editor',
            slug: 'sports-editor'
          }
        },
        categories: {
          nodes: [{
            name: 'Malaysia News',
            slug: 'malaysia-news'
          }]
        },
        featuredImage: {
          node: {
            sourceUrl: 'https://via.placeholder.com/600x400?text=Sports+Image',
            altText: 'Sports Image',
            mediaDetails: {
              width: 600,
              height: 400
            }
          }
        }
      },
      {
        id: '3',
        title: 'Business News: Economic Growth Continues',
        slug: 'business-news-economic-growth-continues',
        excerpt: 'The latest economic indicators show continued growth in key sectors...',
        date: '2025-12-14T09:00:00.000Z',
        modified: '2025-12-14T09:00:00.000Z',
        author: {
          node: {
            name: 'Business Reporter',
            slug: 'business-reporter'
          }
        },
        categories: {
          nodes: [{
            name: 'Business',
            slug: 'business'
          }]
        },
        featuredImage: {
          node: {
            sourceUrl: 'https://via.placeholder.com/600x400?text=Business+Image',
            altText: 'Business Image',
            mediaDetails: {
              width: 600,
              height: 400
            }
          }
        }
      }
    ];

    // Apply pagination
    const perPage = params.per_page || 10;
    const page = params.page || 1;
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;

    return mockPosts.slice(startIndex, endIndex);
  }

  async getPost(slug: string): Promise<WordPressPost | null> {
    // For now, return mock data
    const mockPost: WordPressPost = {
      id: '1',
      title: 'Breaking News: Major Development in Malaysia',
      slug: 'breaking-news-major-development-malaysia',
      excerpt: 'A significant development has occurred that will impact the nation...',
      date: '2025-12-14T10:00:00.000Z',
      modified: '2025-12-14T10:00:00.000Z',
      content: `
        <p>In a surprising turn of events, Malaysia has announced a major new initiative that promises to transform the country's economic landscape. The government unveiled a comprehensive plan aimed at boosting innovation and digital transformation across all sectors.</p>

        <p>The initiative, which was announced during a press conference in Kuala Lumpur, includes significant investments in technology infrastructure, education, and research and development. Prime Minister Datuk Seri Anwar Ibrahim emphasized the importance of preparing Malaysia for the challenges and opportunities of the 21st century.</p>

        <h2>Key Components of the Initiative</h2>

        <ul>
          <li>Digital infrastructure development</li>
          <li>Educational reforms focusing on STEM subjects</li>
          <li>Increased funding for research and development</li>
          <li>Partnerships with leading technology companies</li>
        </ul>

        <p>Industry experts have praised the initiative as a bold step forward for Malaysia's economic development. "This comprehensive approach addresses the core challenges facing our nation in the digital age," said Dr. Lim Wei Ming, an economist at Universiti Malaya.</p>

        <p>The implementation of this initiative is expected to begin in the coming months, with the first phase focusing on pilot projects in key urban centers. The government has allocated RM5 billion for the initial rollout, with additional funding to be made available based on the success of the pilot programs.</p>
      `,
      author: {
        node: {
          name: 'The Sun Staff',
          slug: 'the-sun-staff'
        }
      },
        categories: {
          nodes: [{
            name: 'Malaysia News',
            slug: 'malaysia-news'
          }]
        },
      featuredImage: {
        node: {
          sourceUrl: 'https://via.placeholder.com/800x600?text=Major+Development',
          altText: 'Major Development News',
          mediaDetails: {
            width: 800,
            height: 600
          }
        }
      }
    };

    return mockPost;
  }

  async getCategories(): Promise<any[]> {
    // Mock categories for testing
    return [
      { id: '1', name: 'Malaysia News', slug: 'malaysia-news', parent: null },
      { id: '2', name: 'Asia', slug: 'asia', parent: null },
      { id: '3', name: 'World News', slug: 'world-news', parent: null },
      { id: '4', name: 'Sports', slug: 'sports', parent: null },
      { id: '5', name: 'Business', slug: 'business', parent: null },
      { id: '6', name: 'Opinion', slug: 'opinion', parent: null },
      { id: '7', name: 'Lifestyle', slug: 'lifestyle', parent: null },
    ];
  }

  async getAuthors(): Promise<any[]> {
    const response = await fetch(`${this.baseUrl}/users`);
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }
    return response.json();
  }

  // GraphQL methods
  async graphqlQuery<T>(query: string, variables?: Record<string, any>): Promise<T> {
    const response = await fetch(this.graphqlEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
      throw new Error(`GraphQL API error: ${response.status}`);
    }

    const result = await response.json();
    if (result.errors) {
      throw new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
    }

    return result.data;
  }
}

export const wordpressAPI = new WordPressAPI();