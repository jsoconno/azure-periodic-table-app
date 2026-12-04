import { CodeBlockHeader } from './code-block-header';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
export const CodeSnippet = ({
  codeString,
  language = 'hcl',
}: { codeString?: string; language?: string }) => {
  if (!codeString) return <p className="my-3 text-sm text-muted-foreground">No example is available for this service in this language.</p>;

  return (
    <div className="overflow-hidden rounded-lg bg-[#282c34]">
      <CodeBlockHeader language={language} text={codeString} darkSurface />
      <SyntaxHighlighter language={language} style={oneDark} customStyle={{ fontSize: 13, lineHeight: 1.65, margin: 0, padding: "0.25rem 0.75rem 0.75rem", maxHeight: "24rem", background: "transparent" }}>
        {codeString}
      </SyntaxHighlighter>
    </div>
  );
};

export default CodeSnippet;
