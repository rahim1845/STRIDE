import type { ReactNode } from "react";

/**
 * Shared prose wrapper for legal/long-form pages.
 * Children use h2/h3/p/ul — this provides the rhythm and color.
 */
export default function MarkdownProse({ children }: { children: ReactNode }) {
  return (
    <div
      className="
        max-w-2xl
        [&>h2]:font-display [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-bone
        [&>h2]:mt-12 [&>h2]:mb-4 [&>h2:first-child]:mt-0
        [&>h3]:font-display [&>h3]:text-lg [&>h3]:font-semibold [&>h3]:text-bone
        [&>h3]:mt-8 [&>h3]:mb-3
        [&>p]:mb-4 [&>p]:leading-relaxed [&>p]:text-muted
        [&>ul]:mb-4 [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:text-muted
        [&>ul>li]:mb-2 [&>ul>li]:leading-relaxed
        [&_strong]:text-bone
        [&_a]:text-bone [&_a]:underline [&_a]:decoration-accent/50 [&_a]:underline-offset-4
      "
    >
      {children}
    </div>
  );
}
