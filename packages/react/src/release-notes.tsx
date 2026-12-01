import { useId } from 'react';
import type { ReactNode } from 'react';

export type ReleaseNotesProps = {
  /** Heading supplied by the consumer, for example "What changed in 0.3.0". */
  title: ReactNode;
  /** Markdown/plain text release notes. */
  markdown: string;
  /** Optional extra class names. */
  className?: string;
};

/**
 * Read-only release notes block shared by Neo applications.
 *
 * The consumer owns the content and the translated title; the component owns
 * the accessible section structure and the shared visual treatment.
 */
export function ReleaseNotes({ title, markdown, className }: ReleaseNotesProps) {
  const headingId = useId();
  return (
    <section
      className={['neo-release-notes', className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="neo-release-notes__title">
        {title}
      </h2>
      <pre className="neo-release-notes__body">{markdown}</pre>
    </section>
  );
}
