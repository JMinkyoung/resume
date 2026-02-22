import type { ReactNode } from "react";

type AccentUnderlineProps = {
  children: ReactNode;
  className?: string;
  color?: "red" | "cyan";
};

const AccentUnderline = ({
  children,
  className = "",
  color = "red",
}: AccentUnderlineProps) => {
  const colorClass = color === "cyan" ? "decoration-brand-cyan" : "decoration-brand-red";

  return (
    <span
      className={`underline ${colorClass} decoration-[0.3em] underline-offset-[-0.14em] [text-decoration-skip-ink:none] ${className}`.trim()}
    >
      {children}
    </span>
  );
};

export default AccentUnderline;
