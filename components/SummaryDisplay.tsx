import React, { useState } from 'react';

interface SummaryDisplayProps {
    summary: string;
}

const CopyIcon: React.FC<{ copied: boolean }> = ({ copied }) => (
    copied ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
    ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
    )
);

const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ summary }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(summary);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };
    
    const formatSummary = (text: string) => {
        let html = text;

        // 1. Isolate code blocks first, as they should not be processed for markdown.
        const codeBlocks: string[] = [];
        html = html.replace(/```([\s\S]*?)```/g, (match, code) => {
            const placeholder = `__CODE_BLOCK_${codeBlocks.length}__`;
            // Sanitize to prevent HTML injection from code content
            const sanitizedCode = code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
            codeBlocks.push(`<pre class="bg-slate-100/70 p-4 rounded-md my-4 overflow-x-auto"><code class="font-mono text-sm text-slate-800">${sanitizedCode.trim()}</code></pre>`);
            return placeholder;
        });

        // 2. Process inline elements everywhere else.
        html = html
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
            .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
            .replace(/`([^`]+)`/g, '<code class="bg-slate-200/50 text-indigo-700 px-1 py-0.5 rounded-sm font-mono text-sm">$1</code>'); // Inline code
        
        // 3. Process block elements.
        html = html
            .replace(/^> (.*)/gm, '<blockquote class="border-l-4 border-slate-400 pl-4 italic text-slate-700">$1</blockquote>')
            .replace(/^### (.*)/gm, '<h3 class="text-xl font-semibold mt-4 mb-2">$1</h3>')
            .replace(/^## (.*)/gm, '<h2 class="text-2xl font-bold mt-6 mb-3">$1</h2>')
            .replace(/^# (.*)/gm, '<h1 class="text-3xl font-extrabold mt-8 mb-4">$1</h1>');
            
        // 4. Process lists using a block-replacement strategy to ensure proper wrapping.
        html = html.replace(/((?:^\d+\. .*(?:\n|$))+)/gm, (match) => {
            const items = match.trim().split('\n').map(item => 
                `<li class="mb-1">${item.replace(/^\d+\. /, '')}</li>`
            ).join('');
            return `<ol class="list-decimal pl-5 mb-4">${items}</ol>`;
        });
        
        html = html.replace(/((?:^- .*(?:\n|$))+)/gm, (match) => {
            const items = match.trim().split('\n').map(item => 
                `<li class="mb-1">${item.substring(2)}</li>`
            ).join('');
            return `<ul class="list-disc pl-5 mb-4">${items}</ul>`;
        });
        
        // 5. Re-insert the code blocks.
        html = html.replace(/__CODE_BLOCK_(\d+)__/g, (match, index) => {
            return codeBlocks[parseInt(index, 10)];
        });

        return html;
    };


    return (
        <div className="bg-white/40 p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/60 backdrop-blur-xl relative">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-800">Summary Result</h2>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-black/5 hover:bg-black/10 rounded-lg transition-colors"
                >
                    <CopyIcon copied={copied} />
                    {copied ? 'Copied!' : 'Copy'}
                </button>
            </div>
            <div 
                className="prose prose-slate max-w-none"
                dangerouslySetInnerHTML={{ __html: formatSummary(summary) }}
            >
            </div>
        </div>
    );
};

export default SummaryDisplay;