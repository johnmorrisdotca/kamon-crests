// A crest's id as it is now: an id that was renamed gives the id it became, and any other id is returned as it is.

import { RENAMED } from "./data/renamed.data";

/** The id a crest has now, for an id already written the way this package writes ids. */
export const currentId = (id: string): string => (Object.hasOwn(RENAMED, id) ? RENAMED[id] : id);
