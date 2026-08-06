/**
 * Web Search API Service
 * 
 * Replace API_ENDPOINT and API_KEY with your actual Web Search API details.
 * Example providers: Serper.dev, Google Custom Search, Tavily, etc.
 */

const API_ENDPOINT = 'https://api.tavily.com/search'; 
const API_KEY = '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';

export const searchWeb = async (query) => {
  // --- MOCK RESPONSE FOR DEVELOPMENT ---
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
      }, 1500); 
    });
  }

  // --- ACTUAL API CALL ---
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        api_key: API_KEY,
        query: query,
        search_depth: "advanced",
        include_answer: true,
        // Passing the strict system prompt as a hint if the API supports instruction injection
        topic: "general",
        max_results: 5
      })
    });

    if (!response.ok) {
      throw new Error(`Search API failed with status: ${response.status}`);
    }

    const data = await response.json();
    
    if (data.answer) {
      return data.answer;
    }
    
    // Fallback if no synthesized answer is returned
    let fallbackMarkdown = `# Web Search Results\n\n`;
    if (data.results && data.results.length > 0) {
      data.results.forEach((res, i) => {
         fallbackMarkdown += `### ${i+1}. [${res.title}](${res.url})\n${res.content}\n\n`;
      });
      fallbackMarkdown += `\n\n*Note: The API did not return a synthesized summary, but here are the top findings.*`;
    } else {
      fallbackMarkdown = "No relevant information was found for this query.";
    }
    
    return fallbackMarkdown;
  } catch (error) {
    console.error('Web Search API Error:', error);
    throw new Error('Failed to retrieve web search results. Please try again later.');
  }
};
