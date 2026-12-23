import "@johnmorrisdotca/kamon-crests/element/define";
import "@johnmorrisdotca/kamon-crests/jsx";

export function Crest({ id }: { id: string }) {
  return <kamon-crest crest={id} size="192" animate />;
}
