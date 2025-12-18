// src/types/index.ts
export interface WordPressPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  modified: string;
  content?: string;
  author: {
    node: {
      name: string;
      slug: string;
    };
  };
  categories: {
    nodes: Array<{
      name: string;
      slug: string;
      parent?: {
        node: {
          name: string;
          slug: string;
        };
      };
    }>;
  };
  featuredImage?: {
    node: {
      sourceUrl: string;
      altText: string;
      mediaDetails: {
        width: number;
        height: number;
      };
    };
  };
}

export interface WordPressCategory {
  id: string;
  name: string;
  slug: string;
  parent?: {
    node: {
      name: string;
      slug: string;
    };
  };
  posts?: {
    nodes: WordPressPost[];
  };
}

export interface WordPressAuthor {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface GetPostsParams {
  per_page?: number;
  page?: number;
  categories?: string;
  search?: string;
  author?: string;
  slug?: string;
  orderby?: 'date' | 'title' | 'modified';
  order?: 'asc' | 'desc';
}

export interface HomepageData {
  posts: {
    edges: Array<{
      node: WordPressPost;
    }>;
  };
  categories: {
    nodes: WordPressCategory[];
  };
}