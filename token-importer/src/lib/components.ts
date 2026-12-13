// Component / component-set helpers.

export function makeComponent(
  name: string,
  mode: "HORIZONTAL" | "VERTICAL" | "NONE",
  gap?: number,
  padX?: number,
  padY?: number,
): ComponentNode {
  var c = figma.createComponent();
  c.name = name;
  c.layoutMode = mode;
  if (mode !== "NONE") {
    c.primaryAxisSizingMode = "AUTO";
    c.counterAxisSizingMode = "AUTO";
    c.primaryAxisAlignItems = "MIN";
    c.counterAxisAlignItems = "CENTER";
    c.itemSpacing = gap || 0;
  }
  c.paddingLeft = c.paddingRight = padX || 0;
  c.paddingTop = c.paddingBottom = padY || 0;
  c.fills = [];
  c.strokes = [];
  return c;
}

export function layoutComponentSet(
  set: ComponentSetNode,
  columns?: number,
  pad?: number,
  gapX?: number,
  gapY?: number,
) {
  var p = pad == null ? 32 : pad;
  var gx = gapX == null ? 20 : gapX;
  var gy = gapY == null ? 20 : gapY;
  var cols = columns || set.children.length || 1;
  var x = p;
  var y = p;
  var rowH = 0;
  var maxRight = 0;
  for (var i = 0; i < set.children.length; i++) {
    var child = set.children[i] as FrameNode;
    if (i > 0 && i % cols === 0) {
      x = p;
      y += rowH + gy;
      rowH = 0;
    }
    child.x = x;
    child.y = y;
    x += child.width + gx;
    if (child.height > rowH) rowH = child.height;
    if (x - gx > maxRight) maxRight = x - gx;
  }
  set.resize(Math.max(maxRight + p, p * 2), y + rowH + p);
}

export function makeComponentSet(
  name: string,
  variants: Array<{ name: string; build: () => ComponentNode }>,
  columns?: number,
): ComponentSetNode {
  var comps: ComponentNode[] = [];
  for (var i = 0; i < variants.length; i++) {
    var comp = variants[i].build();
    comp.name = variants[i].name;
    comps.push(comp);
  }
  var set = figma.combineAsVariants(comps, figma.currentPage);
  set.name = name;
  set.fills = [];
  set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
  set.strokeWeight = 2;
  set.dashPattern = [8, 4];
  set.strokeAlign = "INSIDE";
  layoutComponentSet(set, columns);
  return set;
}

/**
 * Expose a field's label and helper text as editable component properties:
 * text properties plus "Show label" / "Show helper" visibility toggles.
 */
export function bindFieldProperties(
  set: ComponentSetNode,
  labelDefault: string,
  helperDefault: string,
) {
  var labelKey = set.addComponentProperty("Label", "TEXT", labelDefault);
  var showLabelKey = set.addComponentProperty("Show label", "BOOLEAN", true);
  var helperKey = set.addComponentProperty(
    "Helper text",
    "TEXT",
    helperDefault,
  );
  var showHelperKey = set.addComponentProperty("Show helper", "BOOLEAN", true);

  function bind(
    variant: ComponentNode,
    layerName: string,
    charactersKey: string,
    visibleKey: string,
  ) {
    var matches = variant.findAll(function (node) {
      return node.name === layerName;
    });
    for (var i = 0; i < matches.length; i++) {
      matches[i].componentPropertyReferences = {
        characters: charactersKey,
        visible: visibleKey,
      };
    }
  }

  for (var i = 0; i < set.children.length; i++) {
    var variant = set.children[i] as ComponentNode;
    bind(variant, "Label", labelKey, showLabelKey);
    bind(variant, "Helper", helperKey, showHelperKey);
  }
}
