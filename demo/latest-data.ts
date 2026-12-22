// The site build supplies the release list and its Japanese notes.
type ReleaseEntry = { id: string; status: "new" | "redrawn" | "fixed"; note: string };
type Release = { version: string; date: string | null; entries: ReleaseEntry[] };

declare const __LATEST_RELEASES__: Release[];
declare const __LATEST_JAPANESE__: Record<string, string>;

export const releases = __LATEST_RELEASES__;
export const japanese = __LATEST_JAPANESE__;
