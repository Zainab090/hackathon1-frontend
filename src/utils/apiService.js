class ApiService {
  constructor(apiEndpoint) {
    this.apiEndpoint = apiEndpoint;
  }

  async queryBook(query, maxResults = 5, minSimilarity = 0.7) {
    try {
      const response = await fetch(`${this.apiEndpoint}/api/v1/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          max_results: maxResults,
          min_similarity: minSimilarity
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error querying book:', error);
      throw error;
    }
  }

  async queryWithSelection(query, selectedText, maxResults = 3, minSimilarity = 0.75) {
    try {
      const response = await fetch(`${this.apiEndpoint}/api/v1/query-with-selection`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query,
          selected_text: selectedText,
          max_results: maxResults,
          min_similarity: minSimilarity
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error querying book with selection:', error);
      throw error;
    }
  }

  async ingestContent(sitemapUrl, forceReindex = false) {
    try {
      const response = await fetch(`${this.apiEndpoint}/api/v1/ingest`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sitemap_url: sitemapUrl,
          force_reindex: forceReindex
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error ingesting content:', error);
      throw error;
    }
  }
}

export default ApiService;