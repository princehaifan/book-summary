import { GoogleGenAI } from "@google/genai";
import { SummaryType } from '../types';

const getPrompt = (title: string, author: string, summaryType: SummaryType): string => {
    let summaryFocus = '';
    switch (summaryType) {
        case SummaryType.KEY_POINTS:
            summaryFocus = 'the main ideas and key points only, in a concise bulleted list.';
            break;
        case SummaryType.DETAILED_BREAKDOWN:
            summaryFocus = 'a detailed, step-by-step explanation of the plot, characters, and major events. Use markdown for clear structure.';
            break;
        case SummaryType.CHAPTER_SUMMARY:
            summaryFocus = 'a condensed summary of each major chapter or section. Use markdown headings for each chapter.';
            break;
        case SummaryType.THEMATIC_SUMMARY:
            summaryFocus = 'an exploration of the major recurring themes. Use markdown to list and explain each theme.';
            break;
        case SummaryType.COMPARATIVE_SUMMARY:
            summaryFocus = 'a comparison of key characters, themes, or concepts within the book to show their differences and similarities.';
            break;
        case SummaryType.CRITICAL_SUMMARY:
            summaryFocus = 'a critical analysis of the book, including its strengths, weaknesses, and overall impact, offering an informed opinion.';
            break;
        case SummaryType.TIMELINE_SUMMARY:
            summaryFocus = 'a chronological timeline of the key events in the story.';
            break;
        case SummaryType.PRACTICAL_SUMMARY:
            summaryFocus = 'how the ideas and lessons from the book can be applied in real life. This is especially relevant for non-fiction.';
            break;
        case SummaryType.SIMPLIFIED_SUMMARY:
            summaryFocus = 'a summary using very plain, simple language that is easy for anyone to understand, avoiding jargon or complex vocabulary.';
            break;
        case SummaryType.QA_SUMMARY:
            summaryFocus = 'the content presented as a series of questions with short, direct answers.';
            break;
        default:
            summaryFocus = 'a general summary.';
    }

    return `You are an expert literary analyst. Generate a high-quality summary for the book "${title}" by ${author}. The summary should be a "${summaryType}", focusing on ${summaryFocus} Format the response using markdown for readability.`;
};

export const summarizeBook = async (
    title: string,
    author: string,
    summaryType: SummaryType
): Promise<string> => {
    try {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const prompt = getPrompt(title, author, summaryType);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.5,
                topP: 0.95,
            }
        });

        return response.text.trim();

    } catch (error) {
        console.error("Error generating summary:", error);
        throw new Error("Failed to generate summary. Please check your connection and API key.");
    }
};
