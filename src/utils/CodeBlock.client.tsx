"use client";

import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import js from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import { funky } from "react-syntax-highlighter/dist/esm/styles/prism";

// Enregistre les langages
SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("css", css);

type CodeBlockProps = {
  language?: string;
  value: string;
};

export default function CodeBlock({ language = "text", value }: CodeBlockProps) {
  return (
    <SyntaxHighlighter language={language} style={funky} wrapLongLines>
      {value}
    </SyntaxHighlighter>
  );
}