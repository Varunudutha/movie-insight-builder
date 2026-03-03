import { NextResponse } from 'next/server';
import Sentiment from 'sentiment';

// Helper to determine summary context based on prominent words
function generateSummary(positiveWords: string[], negativeWords: string[], classification: string): string {
    const uniquePos = Array.from(new Set(positiveWords));
    const uniqueNeg = Array.from(new Set(negativeWords));

    const thematics: { [key: string]: string[] } = {
        acting: ['act', 'acting', 'actor', 'actress', 'performance', 'cast'],
        story: ['story', 'plot', 'script', 'writing', 'dialogue', 'ending'],
        direction: ['directing', 'director', 'pacing', 'shot', 'camera'],
        visuals: ['visuals', 'cgi', 'effects', 'cinematography', 'beautiful', 'looking']
    };

    let mentionedThemes: string[] = [];
    const allWords = [...uniquePos, ...uniqueNeg].map(w => w.toLowerCase());
    for (const [theme, keywords] of Object.entries(thematics)) {
        if (keywords.some(kw => allWords.includes(kw))) {
            mentionedThemes.push(theme);
        }
    }

    const themeStr = mentionedThemes.length > 0 ? mentionedThemes.join(' and ') : 'cinematic elements';
    const posKeyword = uniquePos.length > 0 ? uniquePos[Math.floor(Math.random() * uniquePos.length)] : 'fantastic';
    const negKeyword = uniqueNeg.length > 0 ? uniqueNeg[Math.floor(Math.random() * uniqueNeg.length)] : 'disappointing';

    const templates: { [key: string]: string[] } = {
        Positive: [
            `From the very first scene, this film seems to captivate audiences 🎬. Viewers repeatedly praised its ${themeStr} and the way it balances emotion with style. Many described the experience as ${posKeyword}, making it a standout watch.`,
            `The audience reaction is overwhelmingly enthusiastic, with many calling out the ${themeStr} as a major highlight ✨. It's rare to see a movie feel so ${posKeyword} from beginning to end. Most viewers left feeling completely satisfied by the storytelling.`,
            `This movie is hitting all the right notes with fans. The ${themeStr} received significant praise, and the general mood is incredibly upbeat 🍿. It’s being hailed as ${posKeyword} and a must-see for anyone following the genre.`,
            `Energy is high among reviewers, who can't stop talking about the ${themeStr}! The consensus points toward a ${posKeyword} achievement that resonates deeply with the crowd 🔥. It’s clear that the creative choices really paid off.`,
            `Most viewers genuinely enjoyed this film. The ${themeStr} stood out as particularly impressive, and the storytelling kept audiences hooked throughout. It’s an engaging, ${posKeyword} ride for movie lovers.`
        ],
        Negative: [
            `This film struggled to win over audiences 🎭. Several reviews pointed out issues with the ${themeStr}, which made it harder to stay engaged. While a few found minor things to like, the overall vibe was ${negKeyword}.`,
            `Critics and fans alike seemed distracted by the ${themeStr}, leading to a lukewarm reception. Many felt the execution was ${negKeyword}, which overshadowed any potential the story had. It sadly missed the mark for most.`,
            `The general mood remains critical, with heavy focus on the flaws in the ${themeStr} 🎥. Reviewers didn't hold back, describing their experience as ${negKeyword} and lacking the punch needed to succeed.`,
            `Reviews suggest a difficult journey for this production. The ${themeStr} was frequently cited as a weak point, and audiences felt the end result was ${negKeyword} 🎬. It struggled to maintain momentum or interest.`,
            `Unfortunately, many viewers felt the movie missed the target. The ${themeStr} proved to be a bit of a letdown, and the consensus leans toward it being ${negKeyword} rather than rewarding.`
        ],
        Mixed: [
            `While the movie shines with its ${themeStr}, some viewers felt other parts were a bit ${negKeyword}. Even so, the overall reaction leans toward appreciation rather than disappointment 🎭. It’s a bit of a mixed bag but worth a look.`,
            `Audience opinions are noticeably split on this one. For every fan praising the ${themeStr}, there's another who found the execution ${negKeyword} 🍿. It’s a polarizing piece that sparks plenty of debate among viewers.`,
            `There are definitely flashes of brilliance in the ${themeStr}, but they are offset by some ${negKeyword} moments. It’s an interesting experiment that doesn't quite land for everyone, leaving the mood conflicted but curious.`,
            `The reception is a blend of high praise for the ${themeStr} and genuine frustration with the ${negKeyword} pacing. Most people found it ${uniquePos[0] || 'intriguing'} yet ultimately uneven across its runtime 🎬.`,
            `Reactions to the film were noticeably split among the audience. While some appreciated the ${themeStr}, others felt the story was somewhat ${negKeyword}. It’s a movie that invites different perspectives.`
        ]
    };

    const categoryTemplates = templates[classification] || templates['Mixed'];
    const selectedTemplate = categoryTemplates[Math.floor(Math.random() * categoryTemplates.length)];

    return selectedTemplate.trim();
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const reviews = body.reviews;

        if (!reviews || !Array.isArray(reviews) || reviews.length === 0) {
            return NextResponse.json({
                summary: "There aren’t enough audience reviews available to generate meaningful sentiment insights for this title.",
                classification: "Mixed",
                confidence: 0,
                breakdown: { positive: 0, neutral: 0, negative: 0 },
                themes: [],
                hasReviews: false
            }, { status: 200 });
        }

        const sentimentAnalyzer = new Sentiment();

        let totalScore = 0;
        let allPositiveWords: string[] = [];
        let allNegativeWords: string[] = [];
        let posCount = 0;
        let negCount = 0;
        let neuCount = 0;

        const thematics: { [key: string]: string[] } = {
            'Acting': ['act', 'acting', 'actor', 'actress', 'performance', 'cast'],
            'Story': ['story', 'plot', 'script', 'writing', 'dialogue', 'ending', 'direction'],
            'Visuals': ['visuals', 'cgi', 'effects', 'cinematography', 'beautiful', 'looking'],
            'Music': ['music', 'score', 'soundtrack', 'songs', 'audio'],
            'Pacing': ['pacing', 'slow', 'fast', 'boring', 'length', 'runtime'],
        };

        const themeFrequency: { [key: string]: number } = {};

        // Analyze each review
        reviews.forEach((review) => {
            const text = (typeof review === 'string' ? review : review.content || '').toLowerCase();
            const result = sentimentAnalyzer.analyze(text);
            totalScore += result.score;
            allPositiveWords.push(...result.positive);
            allNegativeWords.push(...result.negative);

            // Per-review sentiment for breakdown
            if (result.score > 2) posCount++;
            else if (result.score < -2) negCount++;
            else neuCount++;

            // Theme detection
            Object.entries(thematics).forEach(([theme, keywords]) => {
                if (keywords.some(kw => text.includes(kw))) {
                    themeFrequency[theme] = (themeFrequency[theme] || 0) + 1;
                }
            });
        });

        // Determine Classification
        let classification: "Positive" | "Mixed" | "Negative" = "Mixed";
        if (totalScore > 5) {
            classification = "Positive";
        } else if (totalScore < -5) {
            classification = "Negative";
        }

        // Calculate Confidence Percentage algorithmically
        const totalWordsMatched = allPositiveWords.length + allNegativeWords.length;
        let confidence = 50;

        if (totalWordsMatched > 0) {
            const dominantWords = classification === 'Positive' ? allPositiveWords.length :
                (classification === 'Negative' ? allNegativeWords.length : Math.max(allPositiveWords.length, allNegativeWords.length));
            const ratio = dominantWords / totalWordsMatched;
            confidence = Math.min(99, Math.round(50 + (ratio * 50)));
        }

        const totalReviews = reviews.length;
        const breakdown = {
            positive: Math.round((posCount / totalReviews) * 100),
            neutral: Math.round((neuCount / totalReviews) * 100),
            negative: Math.round((negCount / totalReviews) * 100),
        };

        // Get top 3 themes
        const sortedThemes = Object.entries(themeFrequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(t => t[0]);

        const summary = generateSummary(allPositiveWords, allNegativeWords, classification);

        return NextResponse.json({
            summary,
            classification,
            confidence,
            breakdown,
            themes: sortedThemes,
            hasReviews: true
        }, { status: 200 });

    } catch (error: any) {
        console.error('[API] Local Analyze error:', error.message);
        return NextResponse.json({ error: error.message || 'Failed to analyze sentiment locally' }, { status: 500 });
    }
}
