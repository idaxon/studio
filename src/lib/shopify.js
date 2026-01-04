/**
 * Shopify Storefront API Utility
 * Yashvi Mishra Design Studio
 * 
 * This module handles all Shopify GraphQL queries.
 * Falls back to mock data if credentials are not configured.
 */

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

const endpoint = domain ? `https://${domain}/api/2024-01/graphql.json` : null;

/**
 * Execute a GraphQL query against Shopify Storefront API
 */
async function shopifyFetch({ query, variables = {} }) {
    if (!endpoint || !storefrontAccessToken) {
        console.warn('Shopify credentials not configured. Using mock data.');
        return null;
    }

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Shopify-Storefront-Access-Token': storefrontAccessToken,
            },
            body: JSON.stringify({ query, variables }),
        });

        if (!response.ok) {
            throw new Error(`Shopify API error: ${response.status}`);
        }

        const json = await response.json();

        if (json.errors) {
            console.error('Shopify GraphQL Errors:', json.errors);
            throw new Error(json.errors[0].message);
        }

        return json.data;
    } catch (error) {
        console.error('Shopify fetch error:', error);
        return null;
    }
}

/**
 * Get featured products for the homepage
 */
export async function getFeaturedProducts(first = 8) {
    const query = `
    query getFeaturedProducts($first: Int!) {
      products(first: $first, sortKey: BEST_SELLING) {
        edges {
          node {
            id
            title
            handle
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
        }
      }
    }
  `;

    const data = await shopifyFetch({ query, variables: { first } });

    if (!data) {
        return null; // Will trigger fallback to mock data
    }

    return data.products.edges.map(({ node }) => ({
        id: node.id,
        title: node.title,
        handle: node.handle,
        price: parseFloat(node.priceRange.minVariantPrice.amount),
        currency: node.priceRange.minVariantPrice.currencyCode,
        image: node.images.edges[0]?.node || null,
    }));
}

/**
 * Get products by collection handle
 */
export async function getCollectionProducts(handle, first = 8) {
    const query = `
    query getCollectionProducts($handle: String!, $first: Int!) {
      collection(handle: $handle) {
        id
        title
        products(first: $first) {
          edges {
            node {
              id
              title
              handle
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                    altText
                    width
                    height
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

    const data = await shopifyFetch({ query, variables: { handle, first } });

    if (!data || !data.collection) {
        return null;
    }

    return data.collection.products.edges.map(({ node }) => ({
        id: node.id,
        title: node.title,
        handle: node.handle,
        price: parseFloat(node.priceRange.minVariantPrice.amount),
        currency: node.priceRange.minVariantPrice.currencyCode,
        image: node.images.edges[0]?.node || null,
    }));
}

/**
 * Check if Shopify is configured
 */
export function isShopifyConfigured() {
    return !!(domain && storefrontAccessToken);
}
