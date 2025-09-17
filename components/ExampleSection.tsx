import React from 'react';

interface ExampleSectionProps {
    onExampleClick: (title: string, author: string) => void;
}

const examples = [
    { title: "Dune", author: "Frank Herbert" },
    { title: "Pride and Prejudice", author: "Jane Austen" },
    { title: "1984", author: "George Orwell" },
];

const ExampleSection: React.FC<ExampleSectionProps> = ({ onExampleClick }) => {
    return (
        <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
                Or try an example:
                {examples.map((ex, index) => (
                    <React.Fragment key={ex.title}>
                        <button
                            onClick={() => onExampleClick(ex.title, ex.author)}
                            className="ml-2 text-indigo-600 hover:underline font-medium"
                        >
                            {ex.title}
                        </button>
                        {index < examples.length - 1 && ','}
                    </React.Fragment>
                ))}
            </p>
        </div>
    );
};

export default ExampleSection;