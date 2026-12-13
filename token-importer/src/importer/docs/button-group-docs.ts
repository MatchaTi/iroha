// Button Group documentation built from native Button instances.
// Mirrors web/src/pages/designs/component-docs/button-group.tsx.

import { tokenPaint } from "../../lib/color";
import { makeFrame } from "../../lib/nodes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import { createButtonElements } from "./button-elements";
import type { ButtonPreviewOptions } from "./button-elements";
import {
  applyDocLineHeights,
  createDocPage,
  docGroup,
  docGrid,
  docRow,
  docSection,
  docSeparator,
  docSpecRow,
  docTile,
  stretchX,
} from "./scaffold";
import type { UiKit } from "../ui-kit";

type Orientation = "horizontal" | "vertical";

type GroupItem =
  | {
      kind: "button";
      variant?: string;
      size?: string;
      options?: ButtonPreviewOptions;
    }
  | { kind: "text"; label: string }
  | { kind: "separator" };

var SEGMENT_RADIUS = 32;

function visibleNode(node: SceneNode): SceneNode {
  // Icon previews wrap the instance in a transparent frame.
  if (
    node.type === "FRAME" &&
    node.name === "Button with icon" &&
    "children" in node
  ) {
    for (var i = 0; i < node.children.length; i++) {
      var child = node.children[i];
      if (child.type === "INSTANCE") return child;
    }
  }
  return node;
}

function applySegment(
  node: SceneNode,
  first: boolean,
  last: boolean,
  vertical: boolean,
) {
  var target = visibleNode(node);
  var shape = target as unknown as RectangleCornerMixin;
  try {
    if (vertical) {
      shape.topLeftRadius = first ? SEGMENT_RADIUS : 0;
      shape.topRightRadius = first ? SEGMENT_RADIUS : 0;
      shape.bottomLeftRadius = last ? SEGMENT_RADIUS : 0;
      shape.bottomRightRadius = last ? SEGMENT_RADIUS : 0;
    } else {
      shape.topLeftRadius = first ? SEGMENT_RADIUS : 0;
      shape.bottomLeftRadius = first ? SEGMENT_RADIUS : 0;
      shape.topRightRadius = last ? SEGMENT_RADIUS : 0;
      shape.bottomRightRadius = last ? SEGMENT_RADIUS : 0;
    }
  } catch (e) {
    /* per-corner overrides unavailable · fall back to a uniform radius */
    try {
      (target as unknown as { cornerRadius: number }).cornerRadius =
        first || last ? SEGMENT_RADIUS : 0;
    } catch (e2) {
      /* keep the component radius */
    }
  }

  // Collapse the shared edge so adjacent borders read as a single divider.
  if (first) return;
  if (!("strokes" in target) || !target.strokes.length) return;
  var strokes = target as unknown as IndividualStrokesMixin;
  try {
    if (vertical) {
      strokes.strokeTopWeight = 0;
    } else {
      strokes.strokeLeftWeight = 0;
    }
  } catch (e) {
    /* individual stroke overrides unavailable */
  }
}

function groupText(kit: UiKit, label: string): FrameNode {
  var box = makeFrame("Button Group Text", "HORIZONTAL", 0);
  box.primaryAxisAlignItems = "CENTER";
  box.counterAxisAlignItems = "CENTER";
  box.paddingLeft = box.paddingRight = 10;
  box.minHeight = 36;
  box.fills = tokenPaint("muted", kit.varMap);
  box.strokes = tokenPaint("border", kit.varMap);
  box.strokeWeight = 1;
  box.strokeAlign = "INSIDE";
  box.appendChild(
    makeTokenText(
      label,
      14,
      "Regular",
      "foreground",
      kit.varMap,
      "Label",
      kit.sansFamily,
    ),
  );
  return box;
}

function groupSeparator(kit: UiKit): RectangleNode {
  var line = figma.createRectangle();
  line.name = "Button Group Separator";
  line.resize(1, 36);
  line.fills = tokenPaint("input", kit.varMap);
  return line;
}

function buttonGroup(
  kit: UiKit,
  btns: ReturnType<typeof createButtonElements>,
  orientation: Orientation,
  items: GroupItem[],
): FrameNode {
  var vertical = orientation === "vertical";
  var group = makeFrame(
    "Button Group",
    vertical ? "VERTICAL" : "HORIZONTAL",
    0,
  );
  group.primaryAxisSizingMode = "AUTO";
  group.counterAxisSizingMode = "AUTO";
  group.primaryAxisAlignItems = "MIN";
  group.counterAxisAlignItems = "CENTER";
  group.fills = [];

  var nodes: SceneNode[] = [];
  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (item.kind === "button") {
      nodes.push(
        btns.buttonPreview(
          item.variant || "Default",
          item.size || "Default",
          item.options || {},
        ),
      );
    } else if (item.kind === "text") {
      nodes.push(groupText(kit, item.label));
    } else {
      nodes.push(groupSeparator(kit));
    }
  }

  for (var ni = 0; ni < nodes.length; ni++) {
    applySegment(nodes[ni], ni === 0, ni === nodes.length - 1, vertical);
    group.appendChild(nodes[ni]);
  }
  return group;
}

export function createButtonGroupDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var sansMediumFamily = kit.sansMediumFamily;
  var sansMediumStyle = kit.sansMediumStyle;
  var shadow = kit.shadow;
  var btns = createButtonElements(kit);

  function group(orientation: Orientation, items: GroupItem[]): FrameNode {
    return buttonGroup(kit, btns, orientation, items);
  }

  function docExampleCard(): FrameNode {
    var wrap = makeFrame("Example Wrap", "HORIZONTAL", 0);
    stretchX(wrap);
    wrap.primaryAxisAlignItems = "CENTER";
    wrap.fills = [];

    var card = makeFrame("Example", "VERTICAL", 0);
    card.resize(448, 1);
    card.primaryAxisSizingMode = "AUTO";
    card.counterAxisSizingMode = "FIXED";
    card.cornerRadius = 24;
    card.fills = tokenPaint("background", varMap);
    card.effects = makeShadows(shadow, 4);
    card.clipsContent = true;
    wrap.appendChild(card);

    // Header · title + subtitle on the left, send button on the right.
    var header = makeFrame("Header", "HORIZONTAL", 0);
    stretchX(header);
    header.primaryAxisAlignItems = "SPACE_BETWEEN";
    header.counterAxisAlignItems = "CENTER";
    header.paddingLeft = header.paddingRight = 16;
    header.paddingTop = header.paddingBottom = 16;
    header.fills = [];
    header.strokes = tokenPaint("border", varMap);
    header.strokeAlign = "INSIDE";
    header.strokeTopWeight = 0;
    header.strokeRightWeight = 0;
    header.strokeBottomWeight = 1;
    header.strokeLeftWeight = 0;
    var heading = makeFrame("Heading", "VERTICAL", 4);
    heading.fills = [];
    heading.appendChild(
      makeTokenText(
        "Compose message",
        16,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    heading.appendChild(
      makeTokenText(
        "Draft saved just now",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    header.appendChild(heading);
    header.appendChild(
      btns.buttonPreview("Default", "Sm", {
        label: "Send",
        leftIcon: true,
        icon: "arrow-right",
      }),
    );
    card.appendChild(header);

    // Body · format toolbar, message area, and send actions.
    var body = makeFrame("Body", "VERTICAL", 16, 16);
    body.fills = [];
    stretchX(body);
    card.appendChild(body);

    var toolbar = makeFrame("Toolbar", "HORIZONTAL", 8);
    stretchX(toolbar);
    toolbar.layoutWrap = "WRAP";
    toolbar.counterAxisAlignItems = "CENTER";
    toolbar.appendChild(
      group("horizontal", [
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "plus" },
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "minus" },
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "x" },
        },
      ]),
    );
    toolbar.appendChild(
      group("horizontal", [
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-left" },
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-down" },
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-right" },
        },
      ]),
    );
    toolbar.appendChild(
      btns.buttonPreview("Outline", "Default", {
        iconOnly: true,
        icon: "plus",
      }),
    );
    body.appendChild(toolbar);

    var message = makeFrame("Message", "VERTICAL", 0);
    stretchX(message);
    message.minHeight = 128;
    message.cornerRadius = 16;
    message.fills = tokenPaint("muted", varMap);
    message.opacity = 0.4;
    body.appendChild(message);

    var footer = makeFrame("Footer", "HORIZONTAL", 0);
    stretchX(footer);
    footer.primaryAxisAlignItems = "MAX";
    footer.fills = [];
    footer.appendChild(
      group("horizontal", [
        { kind: "button", variant: "Ghost", options: { label: "Discard" } },
        {
          kind: "button",
          variant: "Default",
          options: { label: "Send message" },
        },
      ]),
    );
    body.appendChild(footer);

    return wrap;
  }

  function buildButtonGroupDocsPage(): FrameNode {
    var page = createDocPage(kit, {
      breadcrumb: "Button Group",
      title: "Button Groups",
      description:
        "A button group joins related actions into a single, compact control.",
      preview: group("horizontal", [
        { kind: "button", variant: "Outline", options: { label: "Cancel" } },
        { kind: "button", variant: "Default", options: { label: "Save" } },
      ]),
    });

    page.appendChild(docSeparator(kit));

    var tileSmall = 357.33;
    var tileTiny = 262;

    var orientations = docGrid([
      docRow([
        docTile(
          kit,
          "Horizontal",
          group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Left" } },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Middle" },
            },
            { kind: "button", variant: "Outline", options: { label: "Right" } },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Vertical",
          group("vertical", [
            { kind: "button", variant: "Outline", options: { label: "Top" } },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Middle" },
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Bottom" },
            },
          ]),
          tileSmall,
        ),
      ]),
    ]);

    var types = docGrid([
      docRow([
        docTile(
          kit,
          "Default",
          group("horizontal", [
            { kind: "button", options: { label: "Left" } },
            { kind: "button", options: { label: "Right" } },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Secondary",
          group("horizontal", [
            {
              kind: "button",
              variant: "Secondary",
              options: { label: "Left" },
            },
            {
              kind: "button",
              variant: "Secondary",
              options: { label: "Right" },
            },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Outline",
          group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Left" } },
            { kind: "button", variant: "Outline", options: { label: "Right" } },
          ]),
          tileSmall,
        ),
      ]),
    ]);

    var labels = docGrid([
      docRow([
        docTile(
          kit,
          "Text",
          group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "One" } },
            { kind: "button", variant: "Outline", options: { label: "Two" } },
          ]),
          tileTiny,
        ),
        docTile(
          kit,
          "Icon + text",
          group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Attach", leftIcon: true, icon: "plus" },
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Send", leftIcon: true, icon: "arrow-right" },
            },
          ]),
          tileTiny,
        ),
        docTile(
          kit,
          "Icon",
          group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "plus" },
            },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "minus" },
            },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "x" },
            },
          ]),
          tileTiny,
        ),
      ]),
    ]);

    var composition = docGrid([
      docRow([
        docTile(
          kit,
          "With separator",
          group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Copy" } },
            { kind: "separator" },
            { kind: "button", variant: "Outline", options: { label: "Paste" } },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "With text",
          group("horizontal", [
            { kind: "text", label: "https://" },
            { kind: "button", variant: "Outline", options: { label: "Copy" } },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Split action",
          group("horizontal", [
            { kind: "button", options: { label: "Save" } },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "arrow-right" },
            },
          ]),
          tileSmall,
        ),
      ]),
    ]);

    var statesHead = makeFrame("States", "VERTICAL", 16);
    statesHead.fills = [];
    statesHead.appendChild(
      makeTokenText(
        "States",
        14,
        sansMediumStyle,
        "foreground",
        varMap,
        "States",
        sansMediumFamily,
      ),
    );
    statesHead.appendChild(
      docGrid([
        docRow([
          docTile(
            kit,
            "Rest",
            group("horizontal", [
              {
                kind: "button",
                variant: "Outline",
                options: { label: "Left" },
              },
              {
                kind: "button",
                variant: "Outline",
                options: { label: "Right" },
              },
            ]),
            tileSmall,
          ),
          docTile(
            kit,
            "Disabled",
            group("horizontal", [
              {
                kind: "button",
                variant: "Outline",
                options: { label: "Left", disabled: true },
              },
              {
                kind: "button",
                variant: "Outline",
                options: { label: "Right", disabled: true },
              },
            ]),
            tileSmall,
          ),
        ]),
      ]),
    );

    var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
    overviewGroups.fills = [];
    stretchX(overviewGroups);
    overviewGroups.appendChild(docGroup(kit, "Orientations", orientations));
    overviewGroups.appendChild(docGroup(kit, "Types", types));
    overviewGroups.appendChild(docGroup(kit, "Label Types", labels));
    overviewGroups.appendChild(docGroup(kit, "Composition", composition));
    overviewGroups.appendChild(docGroup(kit, "Interactions", statesHead));
    page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));

    page.appendChild(docSeparator(kit));
    page.appendChild(docSection(kit, "Example", null, [docExampleCard()]));

    page.appendChild(docSeparator(kit));

    var specs = makeFrame("Specs", "VERTICAL", 0);
    stretchX(specs);
    specs.fills = [];
    specs.appendChild(docSeparator(kit));
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Orientations", values: ["Horizontal", "Vertical"] },
      { label: "Variants", values: ["Primary", "Secondary", "Outline"] },
      {
        label: "Composition",
        values: [
          "Text buttons",
          "Icon buttons",
          "With separator",
          "With text",
          "Split action",
        ],
      },
      { label: "State", values: ["Rest", "Disabled"] },
      { label: "Label Type", values: ["Text", "Icon + Text", "Icon"] },
      {
        label: "Corners",
        values: ["Shared radius between adjacent buttons"],
      },
    ];
    for (var sri = 0; sri < specRows.length; sri++) {
      specs.appendChild(
        docSpecRow(kit, specRows[sri].label, specRows[sri].values),
      );
      specs.appendChild(docSeparator(kit));
    }
    page.appendChild(docSection(kit, "Specs", null, [specs]));

    applyDocLineHeights(page);
    return page;
  }

  return buildButtonGroupDocsPage();
}
