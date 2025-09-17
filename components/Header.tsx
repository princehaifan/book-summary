import React from 'react';

const BookIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
    </svg>
);


const Header: React.FC = () => {
    return (
        <header className="text-center">
            <div className="flex justify-center items-center gap-4">
                <BookIcon />
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 tracking-tight">
                    Book Summarizer
                </h1>
            </div>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                Instantly get AI-powered summaries of your favorite books. Just enter a title and author to get started.
            </p>
        </header>
    );
};

export default Header;