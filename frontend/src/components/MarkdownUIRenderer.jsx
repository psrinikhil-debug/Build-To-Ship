import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function MarkdownUIRenderer({ content }) {
  if (!content) return null;

  return (
    <div className="markdown-content font-sans text-slate-300">
      <style>{`
        .markdown-content p {
          margin-bottom: 1rem;
          line-height: 1.75;
        }
        .markdown-content p:last-child {
          margin-bottom: 0;
        }
        .markdown-content ul {
          margin-top: 1rem;
          margin-bottom: 1.5rem;
          list-style: none;
          padding-left: 0;
        }
        .markdown-content ul > li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background-color: rgba(15, 23, 42, 0.4); 
          border-radius: 0.75rem;
          border: 1px solid rgba(30, 41, 59, 0.5); 
          margin-bottom: 0.5rem;
          color: #e2e8f0;
        }
        .markdown-content ul > li::before {
          content: '';
          display: block;
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 9999px;
          background-color: #34d399; 
          margin-top: 0.45rem;
          flex-shrink: 0;
          box-shadow: 0 0 8px rgba(52,211,153,0.6);
        }
        .markdown-content ol {
          margin-top: 1rem;
          margin-bottom: 1.5rem;
          list-style: none;
          padding-left: 0;
          counter-reset: step-counter;
        }
        .markdown-content ol > li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background-color: rgba(15, 23, 42, 0.6); 
          border-radius: 0.75rem;
          border: 1px solid rgba(30, 41, 59, 1); 
          margin-bottom: 0.5rem;
          counter-increment: step-counter;
          color: #e2e8f0;
        }
        .markdown-content ol > li::before {
          content: counter(step-counter);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 9999px;
          background-color: rgba(99, 102, 241, 0.2); 
          color: #818cf8; 
          font-size: 0.75rem;
          font-weight: 700;
          flex-shrink: 0;
        }
        /* Nested Lists styling */
        .markdown-content ul ul,
        .markdown-content ol ol,
        .markdown-content ul ol,
        .markdown-content ol ul {
          margin-top: 0.5rem;
          margin-bottom: 0;
          width: 100%;
        }
        .markdown-content li > div {
          width: 100%;
        }
      `}</style>
      
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => <h1 className="text-2xl font-bold text-white mt-8 mb-4 tracking-tight" {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-xl font-semibold text-slate-100 mt-6 mb-3 border-b border-slate-800/80 pb-2" {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-lg font-medium text-indigo-300 mt-5 mb-2" {...props} />,
          h4: ({ node, ...props }) => <h4 className="text-base font-medium text-slate-300 mt-4 mb-2" {...props} />,
          
          p: ({ node, ...props }) => <p className="text-sm text-slate-300" {...props} />,
          
          a: ({ node, ...props }) => (
            <a 
              className="text-indigo-400 hover:text-indigo-300 underline decoration-indigo-500/30 underline-offset-4 transition-colors font-medium break-all" 
              target="_blank" 
              rel="noopener noreferrer" 
              {...props} 
            />
          ),
          
          strong: ({ node, ...props }) => <strong className="font-semibold text-slate-200" {...props} />,
          
          blockquote: ({ node, ...props }) => (
            <blockquote className="my-5 border-l-4 border-indigo-500 bg-indigo-500/10 py-3 px-4 rounded-r-xl text-slate-300 italic text-sm shadow-sm" {...props} />
          ),
          
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-6 rounded-xl border border-slate-800 bg-slate-900/50 shadow-sm">
              <table className="w-full text-sm text-left text-slate-300 border-collapse" {...props} />
            </div>
          ),
          thead: ({ node, ...props }) => <thead className="text-xs text-slate-400 uppercase bg-slate-950/50 border-b border-slate-800" {...props} />,
          tbody: ({ node, ...props }) => <tbody className="divide-y divide-slate-800/80" {...props} />,
          tr: ({ node, ...props }) => <tr className="hover:bg-slate-800/30 transition-colors" {...props} />,
          th: ({ node, ...props }) => <th className="px-4 py-3 font-medium text-slate-200" {...props} />,
          td: ({ node, ...props }) => <td className="px-4 py-3" {...props} />,
          
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            if (!inline) {
              return (
                <div className="my-5 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-md">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                    <span className="text-xs font-mono text-slate-400">{match ? match[1] : 'code'}</span>
                  </div>
                  <pre className="p-4 overflow-x-auto text-sm font-mono text-slate-300">
                    <code className={className} {...props}>
                      {children}
                    </code>
                  </pre>
                </div>
              );
            }
            return (
              <code className="px-1.5 py-0.5 rounded-md bg-slate-800/80 text-indigo-300 font-mono text-[13px] border border-slate-700/50" {...props}>
                {children}
              </code>
            );
          },
          
          img: ({ node, ...props }) => (
            <img className="max-w-full rounded-xl border border-slate-800 shadow-md my-5 mx-auto" {...props} alt={props.alt || 'Research Image'} />
          ),
          
          li: ({ node, ...props }) => {
            // We wrap children in a div so flex layout in CSS pushes content properly
            return (
              <li {...props}>
                <div className="w-full">{props.children}</div>
              </li>
            );
          }
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
