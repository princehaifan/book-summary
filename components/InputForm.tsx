import React from 'react';
import { SummaryType } from '../types';

interface InputFormProps {
    bookTitle: string;
    setBookTitle: (value: string) => void;
    author: string;
    setAuthor: (value: string) => void;
    summaryType: SummaryType;
    setSummaryType: (value: SummaryType) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({
    bookTitle,
    setBookTitle,
    author,
    setAuthor,
    summaryType,
    setSummaryType,
    onSubmit,
    isLoading
}) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="bookTitle" className="block text-sm font-semibold text-gray-700 mb-2">
                        Book Title
                    </label>
                    <input
                        id="bookTitle"
                        type="text"
                        value={bookTitle}
                        onChange={(e) => setBookTitle(e.target.value)}
                        placeholder="e.g., The Lord of the Rings"
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/70 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-500/80"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="author" className="block text-sm font-semibold text-gray-700 mb-2">
                        Author
                    </label>
                    <input
                        id="author"
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="e.g., J.R.R. Tolkien"
                        className="w-full px-4 py-2.5 bg-white/50 border border-white/70 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-gray-500/80"
                        required
                    />
                </div>
            </div>
            <div>
                <label htmlFor="summaryType" className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Summary Type
                </label>
                <select
                    id="summaryType"
                    value={summaryType}
                    onChange={(e) => setSummaryType(e.target.value as SummaryType)}
                    className="w-full px-4 py-2.5 border border-white/70 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white/50"
                >
                    {Object.values(SummaryType).map((type) => (
                        <option key={type} value={type}>
                            {type}
                        </option>
                    ))}
                </select>
            </div>
            <div className="flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-md text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                >
                    {isLoading ? 'Generating...' : 'Generate Summary'}
                </button>
            </div>
        </form>
    );
};

export default InputForm;