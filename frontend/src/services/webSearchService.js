/**
 * Web Search API Service
 * 
 * Replace API_ENDPOINT and API_KEY with your actual Web Search API details.
 * Example providers: Serper.dev, Google Custom Search, Tavily, etc.
 */

const API_ENDPOINT = 'YOUR_WEB_SEARCH_API_ENDPOINT_HERE'; 
const API_KEY = 'YOUR_WEB_SEARCH_API_KEY_HERE';

export const searchWeb = async (query) => {
  // --- MOCK RESPONSE FOR DEVELOPMENT ---
  // If no endpoint is configured, return a rich markdown mock response
  // to demonstrate the Markdown UI renderer capabilities.
  if (API_ENDPOINT === 'YOUR_WEB_SEARCH_API_ENDPOINT_HERE') {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(`
# Web Search Results: ${query}

Here is a comprehensive overview based on real-time web data.

## 1. Quick Summary
This topic has seen significant developments recently. The core concepts revolve around performance, developer experience, and scalability.

## 2. Comparison Table
| Feature | Option A | Option B | Option C |
|---------|----------|----------|----------|
| Speed | Fast | Medium | Very Fast |
| Ecosystem | Massive | Growing | Niche |
| Learning Curve | Moderate | Easy | Steep |

## 3. Key Benefits
* **High Performance**: Optimized for fast rendering and minimal overhead.
* **Flexibility**: Can be adapted to various architectural patterns.
* **Community Support**: A vibrant community providing tutorials and packages.

## 4. Implementation Example
Here is a quick snippet demonstrating how to implement this pattern:

\`\`\`javascript
function initializeFeature() {
  const config = { active: true, mode: 'production' };
  console.log("Feature initialized with:", config);
  return config;
}
\`\`\`

## 5. Step-by-Step Guide
1. First, install the necessary dependencies via npm or yarn.
2. Next, configure your environment variables securely.
3. Finally, instantiate the class and call the initialization method.

## References
* [Official Documentation](https://example.com)
* [Community Forums](https://example.com/forums)
        `);
      }, 1500); // Simulate network delay
    });
  }

  // --- ACTUAL API CALL ---
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${API_KEY}` // adjust based on API requirements
      },
      // Add the strict grounding system prompt to the payload
      // (Modify the JSON structure based on your specific API provider's schema)
      body: JSON.stringify({ 
        query,
        systemPrompt: `You are a research summarizer. Use only the provided search results to answer the user's query. Do not use prior knowledge. Do not make assumptions. Do not expand the answer with unrelated information. Do not include generic introductions or conclusions unless they are supported by the API response. If the answer cannot be found in the provided data, respond exactly: "No relevant information was found for this query." Never invent facts, citations, names, dates, or explanations beyond the supplied data. The displayed response must faithfully represent the API output, preserving all factual details precisely.`
      })
    });

    if (!response.ok) {
      throw new Error(`Search API failed with status: ${response.status}`);
    }

    const data = await response.json();
    
    // Depending on your API provider, extract and return the markdown/text content.
    // Example for an API returning { result: "markdown string" }:
    return data.result || JSON.stringify(data, null, 2);
  } catch (error) {
    console.error('Web Search API Error:', error);
    throw new Error('Failed to retrieve web search results. Please try again later.');
  }
};
