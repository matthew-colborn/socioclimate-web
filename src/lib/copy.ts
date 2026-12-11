/**
 * Build-time helpers that turn content strings into markup. No copy lives here.
 */

const esc = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** True for the [VERIFY ...] and [MATTHEW ...] flags. */
export const isPlaceholder = (s: string | null | undefined): boolean =>
  !s || /^\[(VERIFY|MATTHEW)/.test(s.trim());

/**
 * One *lit* word per heading becomes <em>, which the stylesheet lights cyan.
 * Placeholders inside copy become a visible dashed marker.
 */
export function lit(s: string): string {
  return esc(s)
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // " | " is a deliberate line break in a display headline.
    .replace(/\s\|\s/g, ' <br>')
    .replace(/\[(VERIFY|MATTHEW)([^\]]*)\]/g, '<span class="sc-flag">[$1$2]</span>');
}

export const KIND_LABEL = {
  'working-paper': 'Working paper',
  'operating-paper': 'Operating paper',
  note: 'Note',
  log: 'Log',
} as const;

/** A heading with its line-break marker removed, for <title> and aria use. */
export const plain = (s: string): string => s.replace(/\s\|\s/g, ' ').replace(/\*/g, '');

/** "04 · Research" -> { n: "04", rest: "Research" }. */
export function splitEyebrow(s: string): { n: string; rest: string } {
  const m = s.match(/^(\S+)\s*·\s*(.*)$/);
  return m ? { n: m[1], rest: m[2] } : { n: '', rest: s };
}

export const RS_STATUS_LABEL = {
  draft: 'Draft',
  working: 'Working',
  published: 'Published',
  opening: 'Opening',
} as const;
