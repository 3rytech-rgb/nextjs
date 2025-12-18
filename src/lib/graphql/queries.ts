// src/lib/graphql/queries.ts
export const GET_ALL_POSTS = `
  query GetAllPosts($first: Int, $after: String, $where: RootQueryToPostConnectionWhereArgs) {
    posts(first: $first, after: $after, where: $where) {
      edges {
        node {
          id
          title
          slug
          excerpt
          date
          modified
          author {
            node {
              name
              slug
            }
          }
          categories {
            nodes {
              name
              slug
              parent {
                node {
                  name
                  slug
                }
              }
            }
          }
          featuredImage {
            node {
              sourceUrl
              altText
              mediaDetails {
                width
                height
              }
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_POST_BY_SLUG = `
  query GetPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      title
      slug
      excerpt
      date
      modified
      content
      author {
        node {
          name
          slug
        }
      }
      categories {
        nodes {
          name
          slug
          parent {
            node {
              name
              slug
            }
          }
        }
      }
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
    }
  }
`;

export const GET_CATEGORIES = `
  query GetCategories {
    categories {
      nodes {
        id
        name
        slug
        parent {
          node {
            name
            slug
          }
        }
        posts {
          nodes {
            id
            title
            slug
          }
        }
      }
    }
  }
`;

export const GET_HOMEPAGE_DATA = `
  query GetHomepageData {
    posts(first: 10, where: { status: "publish" }) {
      edges {
        node {
          id
          title
          slug
          excerpt
          date
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
    categories(first: 10) {
      nodes {
        name
        slug
        posts(first: 5) {
          nodes {
            id
            title
            slug
            date
          }
        }
      }
    }
  }
`;