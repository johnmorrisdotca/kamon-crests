// 裏一文銭: the unlettered reverse of the coin in frame 44 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { oneMonCoin } from "./omote-ichi-mon-sen.ts";

export const uraIchiMonSenBuild = (c: Builder): void => {
  oneMonCoin(c);
};
