import React, { useState, useCallback } from 'react';
import { SummaryType } from './types';
import { summarizeBook } from './services/geminiService';
import Header from './components/Header';
import InputForm from './components/InputForm';
import SummaryDisplay from './components/SummaryDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import ExampleSection from './components/ExampleSection';

const App: React.FC = () => {
    const [bookTitle, setBookTitle] = useState<string>('');
    const [author, setAuthor] = useState<string>('');
    const [summaryType, setSummaryType] = useState<SummaryType>(SummaryType.KEY_POINTS);
    const [summary, setSummary] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSummarize = useCallback(async () => {
        if (!bookTitle.trim() || !author.trim()) {
            setError('Please enter both a book title and an author.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setSummary('');

        try {
            const result = await summarizeBook(bookTitle, author, summaryType);
            setSummary(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [bookTitle, author, summaryType]);
    
    const handleExampleClick = (title: string, auth: string) => {
        setBookTitle(title);
        setAuthor(auth);
    };

    return (
        <div className="min-h-screen font-sans text-slate-800">
            <main className="container mx-auto px-4 py-8 md:py-12">
                <Header />
                <div className="mt-8 bg-white/40 p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/60 backdrop-blur-xl">
                    <InputForm
                        bookTitle={bookTitle}
                        setBookTitle={setBookTitle}
                        author={author}
                        setAuthor={setAuthor}
                        summaryType={summaryType}
                        setSummaryType={setSummaryType}
                        onSubmit={handleSummarize}
                        isLoading={isLoading}
                    />
                </div>
                
                <ExampleSection onExampleClick={handleExampleClick} />
                
                <div className="mt-8 space-y-8">
                    {isLoading && <div className="animate-fade-in"><LoadingSpinner /></div>}
                    {error && <div className="animate-fade-in"><ErrorMessage message={error} /></div>}
                    {summary && !isLoading && <div className="animate-fade-in"><SummaryDisplay summary={summary} /></div>}
                </div>
            </main>
            <footer className="text-center py-6 text-slate-600 text-sm">
                <p>Powered by Google Gemini</p>
            </footer>
        </div>
    );
};

export default App;