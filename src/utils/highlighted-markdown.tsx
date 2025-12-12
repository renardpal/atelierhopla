"use client";


// PrismLight is a default export in ESM
import PrismLight from "react-syntax-highlighter/dist/esm/prism-light";

// languages
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import js from "react-syntax-highlighter/dist/esm/languages/prism/javascript";

// theme
import { funky } from "react-syntax-highlighter/dist/esm/styles/prism";

// register languages
PrismLight.registerLanguage("javascript", js);
PrismLight.registerLanguage("css", css);

type CodeBlockProps = {
  className?: string;
  children: string; // 👈 FIX: SyntaxHighlighter requires a string
};

const CodeBlock = ({ className, children }: CodeBlockProps) => {
  let lang = "text";

  if (className && className.startsWith("lang-")) {
    lang = className.replace("lang-", "");
  }

  return (
    <PrismLight language={lang} style={funky} wrapLongLines>
      {children}
    </PrismLight>
  );
};

// markdown-to-jsx wraps code blocks as <pre><code/>
type HighlightedPreBlockProps = {
  children: any;
};

export default function HighlightedPreBlock({ children, ...rest }: HighlightedPreBlockProps) {
  if (children?.type === "code") {
    return <CodeBlock {...children.props} />;
  }

  return <pre {...rest}>{children}</pre>;
}