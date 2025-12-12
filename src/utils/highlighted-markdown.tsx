"use client";

import dynamic from "next/dynamic";

// Load PrismLight only on the client
const PrismLight = dynamic(
  () => import("react-syntax-highlighter/dist/esm/prism-light"),
  { ssr: false }
);

// Load languages & theme also dynamically to avoid SSR issues
const loadLanguages = async () => {
  const [{ default: css }, { default: js }] = await Promise.all([
    import("react-syntax-highlighter/dist/esm/languages/prism/css"),
    import("react-syntax-highlighter/dist/esm/languages/prism/javascript"),
  ]);

  const Prism = (await import("react-syntax-highlighter/dist/esm/prism-light")).default;
  Prism.registerLanguage("css", css);
  Prism.registerLanguage("javascript", js);
};

loadLanguages();

const CodeBlock = ({ className, children }) => {
  let lang = "text";

  if (className && className.startsWith("lang-")) {
    lang = className.replace("lang-", "");
  }

  return (
    <PrismLight
      language={lang}
      style={require("react-syntax-highlighter/dist/esm/styles/prism").funky}
      wrapLongLines
    >
      {children}
    </PrismLight>
  );
};

export default function HighlightedPreBlock({ children, ...rest }) {
  if (children?.type === "code") {
    return <CodeBlock {...children.props} />;
  }
  return <pre {...rest}>{children}</pre>;
}