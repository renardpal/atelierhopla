import dynamic from "next/dynamic";

// Dynamic import pour Netlify / SSR
const CodeBlock = dynamic(() => import("./CodeBlock.client"), { ssr: false });

type HighlightedPreBlockProps = {
  children: any;
};

export default function HighlightedPreBlock({ children, ...rest }: HighlightedPreBlockProps) {
  if (children?.type === "code") {
    const language = children.props.className?.replace("lang-", "") || "text";
    const value = children.props.children || "";
    return <CodeBlock language={language} value={value} />;
  }

  return <pre {...rest}>{children}</pre>;
}