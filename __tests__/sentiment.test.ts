import { SentimentAnalysis } from '../types/sentiment';

describe('Sentiment Parser Logic', () => {
  it('should correctly parse valid JSON response from local mocked string', () => {
    const mockApiResponse = `
      {
        "summary": "This is a great movie with excellent acting.",
        "classification": "Positive",
        "confidence": 95
      }
    `;

    // Simulate what analyze routing does after returning JSON
    const parsedData: SentimentAnalysis = JSON.parse(mockApiResponse);

    expect(parsedData).toHaveProperty("summary");
    expect(parsedData.classification).toBe("Positive");
    expect(parsedData.confidence).toBe(95);
  });
});
