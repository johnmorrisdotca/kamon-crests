/** Types for writing `<kamon-crest>` in React's JSX. */
// The entry @johnmorrisdotca/kamon-crests/jsx: types only, no code. Import it once (`import "@johnmorrisdotca/kamon-crests/jsx"`) in an app that
// writes <kamon-crest> in React's JSX; nothing declares it for you, so it cannot clash with a declaration the app has of its own.

import type * as React from "react";
import type { KamonCrestAttributes, KamonCrestElement } from "./element.js";

declare module "react" {
  // biome-ignore lint/style/noNamespace: React's JSX module augmentation requires this namespace.
  namespace JSX {
    interface IntrinsicElements {
      "kamon-crest": React.DetailedHTMLProps<React.HTMLAttributes<KamonCrestElement>, KamonCrestElement> & KamonCrestAttributes;
    }
  }
}

export {};
