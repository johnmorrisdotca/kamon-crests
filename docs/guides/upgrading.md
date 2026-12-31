---
title: Upgrading and versions
section: upgrading
order: 15
description: What a patch, a minor and a major version change, and what stays the same about crest ids.
---

From 1.0.0 the package follows [semantic versioning](https://semver.org/):

| Version | What changes in it |
| --- | --- |
| Patch (1.0.**1**) | Fixes that do not change any drawing. |
| Minor (1.**1**.0) | New crests, crests redrawn, and new options. A redrawn crest is always named in the [changelog](../../CHANGELOG.md) and its `revision` goes up in `revisions.json`. |
| Major (**2**.0.0) | Removing a crest id or an export, or a breaking change to the API. |

Crest ids are stable: an id is never removed, and never renamed so that it stops working. If a crest is renamed, the old id loads the same crest and `RENAMED_IDS` (in `/manifest`) lists it.

Each crest has a `revision` (1, 2, 3 and so on) and `revisedIn`, the version where its current drawing first shipped. Both are on the crest's record, and `@johnmorrisdotca/kamon-crests/revisions.json` contains the whole history:

```ts
import { manifest } from "@johnmorrisdotca/kamon-crests/manifest";

const record = manifest("janome");
console.log(record?.revision, record?.revisedIn); // 1 "0.1.0"
```

If your pages need a crest to look exactly as it does today, pin an exact version (`"@johnmorrisdotca/kamon-crests": "1.0.0"`, or `kamon-crests@1.0.0` in a CDN address) rather than a range or `@1`. Old versions stay on npm and on the CDN. The package itself includes only current drawings.
