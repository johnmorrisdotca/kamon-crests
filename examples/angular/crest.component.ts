import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from "@angular/core";

@Component({
  selector: "app-crest",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<kamon-crest [attr.crest]="id" size="192" animate></kamon-crest>`,
})
export class CrestComponent implements OnInit {
  @Input() id = "mitsuba-aoi";

  ngOnInit(): void {
    // The element needs a browser: ngOnInit also runs when a server renders, so the import waits for one.
    if (typeof window !== "undefined") void import("@johnmorrisdotca/kamon-crests/element/define");
  }
}
