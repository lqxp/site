export const shortcodeAt = (_text: string, _caret: number): { start: number; query: string } | null => null;
export const insertShortcode = (text: string, ..._rest: unknown[]) => ({ text, caret: text.length });
