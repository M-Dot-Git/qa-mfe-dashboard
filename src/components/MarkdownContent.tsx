import type { ComponentType } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownContentProps {
  source: string;
  className?: string;
}

abstract class MarkdownRendererFactory {
  abstract createRenderer(): ComponentType<MarkdownContentProps>;
}

class GitHubMarkdownRendererFactory extends MarkdownRendererFactory {
  createRenderer(): ComponentType<MarkdownContentProps> {
    const components: Components = {
      a: ({ href, children }) => (
        <a href={href} target="_blank" rel="noreferrer">
          {children}
        </a>
      ),
    };

    return function GitHubMarkdownRenderer({
      source,
      className,
    }: MarkdownContentProps) {
      return (
        <div className={className}>
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {source}
          </ReactMarkdown>
        </div>
      );
    };
  }
}

export const MarkdownContent = new GitHubMarkdownRendererFactory().createRenderer();
