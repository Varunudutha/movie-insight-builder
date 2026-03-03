export interface SentimentAnalysis {
    summary: string;
    classification: 'Positive' | 'Mixed' | 'Negative';
    confidence: number;
    breakdown: {
        positive: number;
        neutral: number;
        negative: number;
    };
    themes: string[];
    hasReviews: boolean;
}
