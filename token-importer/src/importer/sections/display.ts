// Documentation sections that assemble the generated component sets.

import { makeComponentSet } from "../../lib/components";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { createDisplayComponents } from "../components/display";
import { createUiKit } from "../ui-kit";
import type { ImportContext } from "../types";

export function buildDisplaySection(ctx: ImportContext): void {
  var root = ctx.root;
  var kit = createUiKit(ctx);
  var addSetBlock = kit.addSetBlock;
  var {
    buildCardComponent,
    buildAlertComponent,
    buildAvatarComponent,
    buildTableComponent,
    buildProgressComponent,
    buildSkeletonComponent,
    buildSeparatorComponent,
  } = createDisplayComponents(kit);
  // ── Section: Data display ──
  var secDisplay = makeSectionFrame(
    "Components · Display",
    "Data Display",
    "Cards, alerts, avatars, tables, progress, and placeholders",
  );
  var displayWrap = makeFrame("Components", "VERTICAL", 32);
  displayWrap.fills = [];
  addSetBlock(
    displayWrap,
    "Card",
    makeComponentSet(
      "Card",
      [
        {
          name: "Size=Default",
          build: function () {
            return buildCardComponent("Default");
          },
        },
        {
          name: "Size=Sm",
          build: function () {
            return buildCardComponent("Sm");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Alert",
    makeComponentSet(
      "Alert",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildAlertComponent("Default");
          },
        },
        {
          name: "Variant=Destructive",
          build: function () {
            return buildAlertComponent("Destructive");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Avatar",
    makeComponentSet(
      "Avatar",
      [
        {
          name: "Size=Sm",
          build: function () {
            return buildAvatarComponent("Sm", 24, 10);
          },
        },
        {
          name: "Size=Default",
          build: function () {
            return buildAvatarComponent("Default", 32, 12);
          },
        },
        {
          name: "Size=Lg",
          build: function () {
            return buildAvatarComponent("Lg", 40, 14);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Table",
    makeComponentSet(
      "Table",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTableComponent(false);
          },
        },
        {
          name: "Variant=Striped",
          build: function () {
            return buildTableComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    displayWrap,
    "Progress",
    makeComponentSet(
      "Progress",
      [
        {
          name: "Value=0",
          build: function () {
            return buildProgressComponent(0);
          },
        },
        {
          name: "Value=25",
          build: function () {
            return buildProgressComponent(25);
          },
        },
        {
          name: "Value=50",
          build: function () {
            return buildProgressComponent(50);
          },
        },
        {
          name: "Value=75",
          build: function () {
            return buildProgressComponent(75);
          },
        },
        {
          name: "Value=100",
          build: function () {
            return buildProgressComponent(100);
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Skeleton",
    makeComponentSet(
      "Skeleton",
      [
        {
          name: "Type=Text",
          build: function () {
            return buildSkeletonComponent("Text");
          },
        },
        {
          name: "Type=Circle",
          build: function () {
            return buildSkeletonComponent("Circle");
          },
        },
        {
          name: "Type=Card",
          build: function () {
            return buildSkeletonComponent("Card");
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    displayWrap,
    "Separator",
    makeComponentSet(
      "Separator",
      [
        {
          name: "Orientation=Horizontal",
          build: function () {
            return buildSeparatorComponent("Horizontal");
          },
        },
        {
          name: "Orientation=Vertical",
          build: function () {
            return buildSeparatorComponent("Vertical");
          },
        },
      ],
      2,
    ),
  );
  secDisplay.appendChild(displayWrap);
  root.appendChild(secDisplay);
}
