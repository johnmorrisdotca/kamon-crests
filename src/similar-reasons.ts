// The order of these labels is the order of the reason codes in the generated rankings.
export const REASONS = [
  { id: "frame-variant", en: "Framed and unframed pair", ja: "枠あり・なしの組" },
  { id: "same-motif-different-frame", en: "Same motif, different frame", ja: "同じ図柄で枠が違う" },
  { id: "same-motif", en: "Same main motif", ja: "主な図柄が同じ" },
  { id: "same-family", en: "Same motif family", ja: "同じ系統の図柄" },
  { id: "shared-motif", en: "Shared motif", ja: "共通の図柄がある" },
  { id: "same-arrangement-different-motif", en: "Same arrangement, different motif", ja: "同じ配置で図柄が違う" },
  { id: "same-arrangement", en: "Same arrangement", ja: "配置が同じ" },
  { id: "same-frame", en: "Same frame", ja: "枠が同じ" },
  { id: "unframed", en: "Both unframed", ja: "どちらも枠なし" },
  { id: "similar-frames", en: "Similar rings", ja: "枠が似ている" },
  { id: "looks-alike", en: "Similar silhouette", ja: "形が似ている" },
  { id: "shared-construction-part", en: "Shared construction part", ja: "作図の部品が共通" },
  { id: "frame-name", en: "Names differ only by the frame", ja: "名前の違いは枠だけ" },
] as const;
