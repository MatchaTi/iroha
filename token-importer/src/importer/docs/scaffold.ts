// Shared scaffolding for the component documentation pages.

import {
  queueFadedFills,
  setFadedFills,
  tokenHex,
  tokenPaint,
} from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeWrappedText } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

// A frame cannot fill its parent and hug its children at the same time, so the
// stretch axis has to be FIXED for layoutAlign = "STRETCH" to resolve.
export function stretchX(frame: FrameNode): FrameNode {
  if (frame.layoutMode === "HORIZONTAL") {
    frame.primaryAxisSizingMode = "FIXED";
  } else if (frame.layoutMode === "VERTICAL") {
    frame.counterAxisSizingMode = "FIXED";
  }
  frame.layoutAlign = "STRETCH";
  return frame;
}

export function irohaLogo(kit: UiKit, size: number): FrameNode {
  var varMap = kit.varMap;
  var wrap = makeFrame("Iroha Logo", "NONE");
  wrap.resize(size, size);
  wrap.fills = [];
  wrap.clipsContent = false;
  var s = size * 0.62;
  var offsets = [
    { x: size * 0.02, y: size * 0.02, o: 0.3 },
    { x: size * 0.19, y: size * 0.19, o: 0.6 },
    { x: size * 0.36, y: size * 0.36, o: 1 },
  ];
  for (var li = 0; li < offsets.length; li++) {
    var sq = makeBox(
      "Square " + (li + 1),
      s,
      s,
      tokenPaint("primary", varMap),
      size * 0.12,
    );
    queueFadedFills(sq, offsets[li].o);
    sq.x = offsets[li].x;
    sq.y = offsets[li].y;
    wrap.appendChild(sq);
  }
  return wrap;
}

export function docTile(
  kit: UiKit,
  label: string,
  preview: SceneNode,
  size: number,
): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var tile = makeFrame("Tile · " + label, "VERTICAL", 12);
  tile.fills = [];

  var box = makeFrame("Preview · " + label, "HORIZONTAL", 0, 24, 24);
  box.resize(size, size);
  box.primaryAxisSizingMode = "FIXED";
  box.counterAxisSizingMode = "FIXED";
  box.primaryAxisAlignItems = "CENTER";
  box.counterAxisAlignItems = "CENTER";
  box.cornerRadius = 24;
  setFadedFills(box, tokenPaint("muted", varMap), 0.3);
  box.strokes = tokenPaint("border", varMap);
  box.strokeWeight = 1;
  box.strokeAlign = "INSIDE";
  box.appendChild(preview);
  tile.appendChild(box);

  tile.appendChild(
    makeTokenText(
      label,
      14,
      "Regular",
      "foreground",
      varMap,
      "Label",
      sansFamily,
    ),
  );
  return tile;
}

export function docGrid(rows: FrameNode[]): FrameNode {
  var grid = makeFrame("Grid", "VERTICAL", 24);
  grid.fills = [];
  stretchX(grid);
  for (var ri = 0; ri < rows.length; ri++) grid.appendChild(rows[ri]);
  return grid;
}

export function docRow(tiles: FrameNode[]): FrameNode {
  var row = makeFrame("Row", "HORIZONTAL", 24);
  row.fills = [];
  row.counterAxisAlignItems = "MIN";
  for (var ti = 0; ti < tiles.length; ti++) row.appendChild(tiles[ti]);
  return row;
}

export function docGroup(
  kit: UiKit,
  title: string,
  content: FrameNode,
): FrameNode {
  var group = makeFrame("Group · " + title, "VERTICAL", 16);
  group.fills = [];
  stretchX(group);
  group.appendChild(
    makeTokenText(
      title,
      18,
      kit.sansMediumStyle,
      "foreground",
      kit.varMap,
      "Group Title",
      kit.sansMediumFamily,
    ),
  );
  group.appendChild(content);
  return group;
}

export function docSection(
  kit: UiKit,
  title: string,
  description: string | null,
  content: FrameNode[],
): FrameNode {
  var section = makeFrame("Section · " + title, "VERTICAL", 32);
  section.fills = [];
  stretchX(section);
  var head = makeFrame("Header", "VERTICAL", 4);
  head.fills = [];
  head.appendChild(
    makeTokenText(
      title,
      24,
      kit.sansMediumStyle,
      "foreground",
      kit.varMap,
      "Section Title",
      kit.sansMediumFamily,
    ),
  );
  if (description) {
    head.appendChild(
      makeTokenText(
        description,
        14,
        "Regular",
        "foreground",
        kit.varMap,
        "Section Description",
        kit.sansFamily,
      ),
    );
  }
  section.appendChild(head);
  for (var ci = 0; ci < content.length; ci++) section.appendChild(content[ci]);
  return section;
}

// Card/body text on the website uses Tailwind line heights, which are looser
// than Figma's default font metrics. Apply them after the page is built so
// section heights line up with the browser.
export function applyDocLineHeights(root: FrameNode) {
  var lineBySize: Record<string, number> = {
    "12": 16,
    "14": 20,
    "16": 24,
    "18": 28,
    "24": 32,
    "40": 60,
  };
  function walk(node: SceneNode) {
    if (node.type === "INSTANCE") return;
    if (node.type === "TEXT") {
      var size = node.fontSize;
      if (typeof size === "number") {
        var line = lineBySize[String(size)];
        if (line) node.lineHeight = { unit: "PIXELS", value: line };
      }
      return;
    }
    if ("children" in node) {
      var kids = (node as ChildrenMixin).children;
      for (var ki = 0; ki < kids.length; ki++) walk(kids[ki]);
    }
  }
  walk(root);
}

export function docSeparator(kit: UiKit): RectangleNode {
  var line = figma.createRectangle();
  line.name = "Separator";
  line.fills = tokenPaint("border", kit.varMap);
  line.resize(1120, 1);
  line.layoutAlign = "STRETCH";
  return line;
}

export function docSpecRow(
  kit: UiKit,
  label: string,
  values: string[],
): FrameNode {
  var row = makeFrame("Spec · " + label, "HORIZONTAL", 24);
  stretchX(row);
  row.counterAxisAlignItems = "MIN";
  row.paddingTop = 16;
  row.paddingBottom = 16;
  row.fills = [];

  var labelCell = makeFrame("Label", "VERTICAL", 0);
  labelCell.resize(240, 1);
  labelCell.primaryAxisSizingMode = "AUTO";
  labelCell.counterAxisSizingMode = "FIXED";
  labelCell.fills = [];
  labelCell.appendChild(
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
  row.appendChild(labelCell);

  var valueCell = makeFrame("Values", "VERTICAL", 2);
  valueCell.counterAxisSizingMode = "FIXED";
  valueCell.layoutGrow = 1;
  valueCell.fills = [];
  for (var vi = 0; vi < values.length; vi++) {
    valueCell.appendChild(
      makeTokenText(
        values[vi],
        14,
        "Regular",
        "foreground",
        kit.varMap,
        "Value",
        kit.sansFamily,
      ),
    );
  }
  row.appendChild(valueCell);
  return row;
}

export interface DocPageOptions {
  /** Current crumb in the header, e.g. "Button Group". */
  breadcrumb: string;
  title: string;
  description: string;
  /** Node shown inside the hero preview card. */
  preview: SceneNode;
}

/**
 * Page shell shared by every component doc: header, breadcrumb, and hero.
 * Callers append separators and sections to the returned frame.
 */
export function createDocPage(kit: UiKit, opts: DocPageOptions): FrameNode {
  var varMap = kit.varMap;
  var page = makeFrame(
    kit.projectName + " · " + opts.breadcrumb + " Documentation",
    "VERTICAL",
    60,
  );
  page.resize(1440, 1);
  page.primaryAxisSizingMode = "AUTO";
  page.counterAxisSizingMode = "FIXED";
  page.counterAxisAlignItems = "MIN";
  page.paddingLeft = page.paddingRight = 160;
  page.paddingTop = page.paddingBottom = 128;
  page.fills = tokenPaint("background", varMap);

  // Header · logo + project name, then breadcrumb.
  var head = makeFrame("Page Header", "VERTICAL", 32);
  head.fills = [];
  stretchX(head);
  var brand = makeFrame("Brand", "HORIZONTAL", 16);
  brand.counterAxisAlignItems = "CENTER";
  brand.fills = [];
  brand.appendChild(irohaLogo(kit, 64));
  brand.appendChild(
    makeTokenText(
      kit.projectName + " Design System",
      24,
      kit.sansMediumStyle,
      "foreground",
      varMap,
      "Project",
      kit.sansMediumFamily,
    ),
  );
  head.appendChild(brand);
  var crumb = makeFrame("Breadcrumb", "HORIZONTAL", 10);
  crumb.counterAxisAlignItems = "CENTER";
  crumb.fills = [];
  crumb.appendChild(
    makeTokenText(
      kit.projectName,
      14,
      "Regular",
      "muted-foreground",
      varMap,
      "Root",
      kit.sansFamily,
    ),
  );
  crumb.appendChild(
    makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
  );
  crumb.appendChild(
    makeTokenText(
      "Components",
      14,
      "Regular",
      "muted-foreground",
      varMap,
      "Section",
      kit.sansFamily,
    ),
  );
  crumb.appendChild(
    makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
  );
  crumb.appendChild(
    makeTokenText(
      opts.breadcrumb,
      14,
      "Regular",
      "foreground",
      varMap,
      "Current",
      kit.sansFamily,
    ),
  );
  head.appendChild(crumb);
  page.appendChild(head);

  // Hero · preview + title + description.
  var hero = makeFrame("Hero", "VERTICAL", 24);
  hero.fills = [];
  stretchX(hero);
  hero.counterAxisAlignItems = "CENTER";
  var previewCard = makeFrame("Preview Card", "HORIZONTAL", 0, 24, 24);
  previewCard.resize(192, 192);
  previewCard.primaryAxisSizingMode = "FIXED";
  previewCard.counterAxisSizingMode = "FIXED";
  previewCard.primaryAxisAlignItems = "CENTER";
  previewCard.counterAxisAlignItems = "CENTER";
  previewCard.cornerRadius = 32;
  previewCard.fills = tokenPaint("secondary", varMap);
  previewCard.appendChild(opts.preview);
  hero.appendChild(previewCard);

  var heroText = makeFrame("Intro", "VERTICAL", 12);
  stretchX(heroText);
  heroText.counterAxisAlignItems = "CENTER";
  heroText.fills = [];
  heroText.appendChild(
    makeTokenText(
      opts.title,
      40,
      kit.sansMediumStyle,
      "foreground",
      varMap,
      "Title",
      kit.sansMediumFamily,
    ),
  );
  var heroDescription = makeWrappedText(
    opts.description,
    16,
    "Regular",
    "foreground",
    varMap,
    500,
    "Description",
    kit.sansFamily,
  );
  heroDescription.textAlignHorizontal = "CENTER";
  heroText.appendChild(heroDescription);
  hero.appendChild(heroText);
  page.appendChild(hero);

  return page;
}
