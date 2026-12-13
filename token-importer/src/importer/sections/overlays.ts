// Documentation sections that assemble the generated component sets.

import { makeComponentSet } from "../../lib/components";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { createOverlayComponents } from "../components/overlays";
import { createUiKit } from "../ui-kit";
import type { ImportContext } from "../types";

export function buildOverlaysSection(ctx: ImportContext): void {
  var root = ctx.root;
  var kit = createUiKit(ctx);
  var addSetBlock = kit.addSetBlock;
  var {
    buildDialogComponent,
    buildDropdownComponent,
    buildTooltipComponent,
    buildPopoverComponent,
    buildHoverCardComponent,
    buildSheetComponent,
  } = createOverlayComponents(kit);
  // ── Section: Overlays ──
  var secOverlay = makeSectionFrame(
    "Components · Overlays",
    "Overlays",
    "Dialogs, sheets, menus, popovers, hover cards, and tooltips",
  );
  var overlayWrap = makeFrame("Components", "VERTICAL", 32);
  overlayWrap.fills = [];
  addSetBlock(
    overlayWrap,
    "Dialog",
    makeComponentSet(
      "Dialog",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildDialogComponent("Default");
          },
        },
        {
          name: "Variant=Destructive",
          build: function () {
            return buildDialogComponent("Destructive");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Sheet",
    makeComponentSet(
      "Sheet",
      [
        {
          name: "Side=Right",
          build: function () {
            return buildSheetComponent("Right");
          },
        },
        {
          name: "Side=Left",
          build: function () {
            return buildSheetComponent("Left");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Dropdown Menu",
    makeComponentSet(
      "Dropdown Menu",
      [
        {
          name: "State=Closed",
          build: function () {
            return buildDropdownComponent(false);
          },
        },
        {
          name: "State=Open",
          build: function () {
            return buildDropdownComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Popover",
    makeComponentSet(
      "Popover",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildPopoverComponent(false);
          },
        },
        {
          name: "Variant=Form",
          build: function () {
            return buildPopoverComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Hover Card",
    makeComponentSet(
      "Hover Card",
      [
        {
          name: "State=Default",
          build: function () {
            return buildHoverCardComponent(false);
          },
        },
        {
          name: "State=Compact",
          build: function () {
            return buildHoverCardComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    overlayWrap,
    "Tooltip",
    makeComponentSet(
      "Tooltip",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTooltipComponent(false);
          },
        },
        {
          name: "Variant=Shortcut",
          build: function () {
            return buildTooltipComponent(true);
          },
        },
      ],
      2,
    ),
  );
  secOverlay.appendChild(overlayWrap);
  root.appendChild(secOverlay);
}
