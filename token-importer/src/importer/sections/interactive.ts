// Documentation sections that assemble the generated component sets.

import { makeComponentSet } from "../../lib/components";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { createInteractiveComponents } from "../components/interactive";
import { createUiKit } from "../ui-kit";
import type { ImportContext } from "../types";

export function buildInteractiveSection(ctx: ImportContext): void {
  var root = ctx.root;
  var kit = createUiKit(ctx);
  var addSetBlock = kit.addSetBlock;
  var {
    buildToggleComponent,
    buildSliderComponent,
    buildScrollAreaComponent,
    buildCalendarComponent,
  } = createInteractiveComponents(kit);
  // ── Section: Interactive ──
  var secInteractive = makeSectionFrame(
    "Components · Interactive",
    "Interactive Controls",
    "Toggles, sliders, scroll areas, and calendars",
  );
  var interactiveWrap = makeFrame("Components", "VERTICAL", 32);
  interactiveWrap.fills = [];
  addSetBlock(
    interactiveWrap,
    "Toggle",
    makeComponentSet(
      "Toggle",
      [
        {
          name: "Variant=Default, State=Off",
          build: function () {
            return buildToggleComponent("Default", "Off");
          },
        },
        {
          name: "Variant=Default, State=On",
          build: function () {
            return buildToggleComponent("Default", "On");
          },
        },
        {
          name: "Variant=Outline, State=Off",
          build: function () {
            return buildToggleComponent("Outline", "Off");
          },
        },
        {
          name: "Variant=Outline, State=On",
          build: function () {
            return buildToggleComponent("Outline", "On");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Slider",
    makeComponentSet(
      "Slider",
      [
        {
          name: "Value=0",
          build: function () {
            return buildSliderComponent(0);
          },
        },
        {
          name: "Value=50",
          build: function () {
            return buildSliderComponent(50);
          },
        },
        {
          name: "Value=100",
          build: function () {
            return buildSliderComponent(100);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Scroll Area",
    makeComponentSet(
      "Scroll Area",
      [
        {
          name: "Orientation=Vertical",
          build: function () {
            return buildScrollAreaComponent(true);
          },
        },
        {
          name: "Orientation=Horizontal",
          build: function () {
            return buildScrollAreaComponent(false);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    interactiveWrap,
    "Calendar",
    makeComponentSet(
      "Calendar",
      [
        {
          name: "State=Default",
          build: function () {
            return buildCalendarComponent(18);
          },
        },
        {
          name: "State=Unselected",
          build: function () {
            return buildCalendarComponent(null);
          },
        },
      ],
      2,
    ),
  );
  secInteractive.appendChild(interactiveWrap);
  root.appendChild(secInteractive);
}
