// Button documentation generated from the native Button component set.

import {
  queueFadedFills,
  setFadedFills,
  tokenHex,
  tokenPaint,
} from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeWrappedText } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import { BUTTON_SIZES } from "../components/button";
import type { UiKit } from "../ui-kit";

export function createButtonDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var sansMediumFamily = kit.sansMediumFamily;
  var sansMediumStyle = kit.sansMediumStyle;
  var projectName = kit.projectName;
  var radiusPx = kit.radiusPx;
  var shadow = kit.shadow;
  var btnComps = kit.btnComps;
  var btnCompMap = kit.btnCompMap;
  function irohaLogo(size: number): FrameNode {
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

  // ── Documentation generated from the native component library ──
  // The values pasted into the plugin are tokens only. Documentation reuses
  // the real Figma components created above (Button variants × sizes) instead
  // of drawing approximations with rectangles.

  function findButtonComponent(
    variant: string,
    size: string,
  ): ComponentNode | null {
    var mapped = btnCompMap[variant + "|" + size];
    if (mapped) return mapped;
    for (var bi = 0; bi < btnComps.length; bi++) {
      var comp = btnComps[bi];
      if (
        comp.name.indexOf("Variant=" + variant + ",") === 0 &&
        comp.name.indexOf("Size=" + size) >= 0
      ) {
        return comp;
      }
    }
    return null;
  }

  function setInstanceLabel(instance: InstanceNode, text: string) {
    try {
      var label = instance.findOne(function (n) {
        return n.type === "TEXT";
      }) as TextNode | null;
      if (label) label.characters = text;
    } catch (e) {
      /* keep the default label */
    }
  }

  function buttonMetric(size: string) {
    for (var si = 0; si < BUTTON_SIZES.length; si++) {
      if (BUTTON_SIZES[si].name === size) return BUTTON_SIZES[si];
    }
    return BUTTON_SIZES[1];
  }

  function buttonInstance(
    variant: string,
    size: string,
    label?: string,
  ): InstanceNode | null {
    var comp = findButtonComponent(variant, size);
    if (!comp) return null;
    var instance = comp.createInstance();
    instance.name = "Button · " + variant + " / " + size;
    if (label != null) setInstanceLabel(instance, label);
    return instance;
  }

  function buttonPreview(
    variant: string,
    size: string,
    options?: {
      label?: string;
      leftIcon?: boolean;
      rightIcon?: boolean;
      iconOnly?: boolean;
      hover?: boolean;
      disabled?: boolean;
      icon?: string;
    },
  ): SceneNode {
    var opts = options || {};
    var instance = buttonInstance(
      variant,
      size,
      opts.iconOnly ? "" : opts.label != null ? opts.label : "Button",
    );
    if (!instance) {
      var fallback = makeFrame("Button", "HORIZONTAL", 0, 16, 8);
      fallback.cornerRadius = Math.max(Math.round(radiusPx - 2), 0);
      fallback.fills = tokenPaint("primary", varMap);
      fallback.appendChild(
        makeTokenText("Button", 14, "Regular", "primary-foreground", varMap),
      );
      return fallback;
    }

    if (opts.hover) {
      setFadedFills(instance, tokenPaint("primary", varMap), 0.8);
    }
    if (opts.disabled) instance.opacity = 0.5;

    // The web icon-only button is size-9 (36 × 36).
    if (opts.iconOnly) {
      try {
        instance.primaryAxisSizingMode = "FIXED";
        instance.resize(36, Math.max(instance.height, 36));
      } catch (e) {
        /* keep the natural size */
      }
    }

    if (!opts.leftIcon && !opts.rightIcon && !opts.iconOnly) return instance;

    // Instances cannot receive new layers, so the icon sits on top of the
    // instance inside a small wrapper and the instance padding is widened by
    // the icon + the component's own gap, exactly like the web layout.
    var metric = buttonMetric(size);
    var reserve = metric.px + 16 + metric.gap;
    var reserveApplied = false;
    try {
      if (opts.leftIcon) instance.paddingLeft = reserve;
      if (opts.rightIcon) instance.paddingRight = reserve;
      reserveApplied =
        (!opts.leftIcon || Math.abs(instance.paddingLeft - reserve) < 0.5) &&
        (!opts.rightIcon || Math.abs(instance.paddingRight - reserve) < 0.5);
    } catch (e) {
      /* padding override unavailable */
    }
    if (!reserveApplied) {
      // Fallback: reserve the icon's room with spaces in the label, so the
      // icon never sits on top of the text even if instance padding is locked.
      var spacer = "      ";
      var baseLabel = opts.label != null ? opts.label : "Button";
      setInstanceLabel(
        instance,
        opts.leftIcon ? spacer + baseLabel : baseLabel + spacer,
      );
    }

    var wrap = makeFrame("Button with icon", "NONE");
    wrap.resize(instance.width, instance.height);
    wrap.fills = [];
    instance.x = 0;
    instance.y = 0;
    wrap.appendChild(instance);

    var iconName =
      opts.icon || (opts.leftIcon || opts.iconOnly ? "plus" : "arrow-right");
    var iconColor = tokenHex(
      variant === "Default"
        ? "primary-foreground"
        : variant === "Destructive"
          ? "destructive-foreground"
          : variant === "Link"
            ? "primary"
            : "foreground",
      "#FFFFFF",
    );
    var icon = makeIcon(iconName, iconColor, 16);
    if (opts.iconOnly) {
      icon.x = (instance.width - 16) / 2;
    } else if (opts.leftIcon) {
      icon.x = metric.px;
    } else {
      icon.x = instance.width - metric.px - 16;
    }
    icon.y = (instance.height - 16) / 2;
    wrap.appendChild(icon);
    return wrap;
  }

  function docTile(label: string, preview: SceneNode, size: number): FrameNode {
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

  function docGrid(rows: FrameNode[]): FrameNode {
    var grid = makeFrame("Grid", "VERTICAL", 24);
    grid.fills = [];
    stretchX(grid);
    for (var ri = 0; ri < rows.length; ri++) grid.appendChild(rows[ri]);
    return grid;
  }

  function docRow(tiles: FrameNode[]): FrameNode {
    var row = makeFrame("Row", "HORIZONTAL", 24);
    row.fills = [];
    row.counterAxisAlignItems = "MIN";
    for (var ti = 0; ti < tiles.length; ti++) row.appendChild(tiles[ti]);
    return row;
  }

  function docGroup(title: string, content: FrameNode): FrameNode {
    var group = makeFrame("Group · " + title, "VERTICAL", 16);
    group.fills = [];
    stretchX(group);
    group.appendChild(
      makeTokenText(
        title,
        18,
        sansMediumStyle,
        "foreground",
        varMap,
        "Group Title",
        sansMediumFamily,
      ),
    );
    group.appendChild(content);
    return group;
  }

  function docSection(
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
        sansMediumStyle,
        "foreground",
        varMap,
        "Section Title",
        sansMediumFamily,
      ),
    );
    if (description) {
      head.appendChild(
        makeTokenText(
          description,
          14,
          "Regular",
          "foreground",
          varMap,
          "Section Description",
          sansFamily,
        ),
      );
    }
    section.appendChild(head);
    for (var ci = 0; ci < content.length; ci++)
      section.appendChild(content[ci]);
    return section;
  }

  // Card/body text on the website uses Tailwind line heights, which are looser
  // than Figma's default font metrics. Apply them after the page is built so
  // section heights line up with the browser.
  function applyDocLineHeights(root: FrameNode) {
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

  // A frame cannot fill its parent and hug its children at the same time, so
  // the stretch axis has to be FIXED for layoutAlign = "STRETCH" to resolve.
  function stretchX(frame: FrameNode): FrameNode {
    if (frame.layoutMode === "HORIZONTAL") {
      frame.primaryAxisSizingMode = "FIXED";
    } else if (frame.layoutMode === "VERTICAL") {
      frame.counterAxisSizingMode = "FIXED";
    }
    frame.layoutAlign = "STRETCH";
    return frame;
  }

  function docSeparator(): RectangleNode {
    var line = figma.createRectangle();
    line.name = "Separator";
    line.fills = tokenPaint("border", varMap);
    line.resize(1120, 1);
    line.layoutAlign = "STRETCH";
    return line;
  }

  function docExampleCard(): FrameNode {
    var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
    stretchX(card);
    card.primaryAxisAlignItems = "CENTER";
    card.counterAxisAlignItems = "CENTER";
    card.cornerRadius = 32;
    card.fills = tokenPaint("secondary", varMap);
    card.clipsContent = true;

    var phone = makeFrame("Phone", "VERTICAL", 0);
    phone.resize(384, 1);
    phone.primaryAxisSizingMode = "AUTO";
    phone.counterAxisSizingMode = "FIXED";
    phone.paddingLeft = phone.paddingRight = 16;
    phone.paddingTop = phone.paddingBottom = 16;
    phone.cornerRadius = 32;
    phone.fills = tokenPaint("background", varMap);
    phone.effects = makeShadows(shadow, 3);
    card.appendChild(phone);

    var status = makeFrame("Status", "HORIZONTAL", 0);
    stretchX(status);
    status.primaryAxisAlignItems = "SPACE_BETWEEN";
    status.paddingLeft = status.paddingRight = 8;
    status.paddingBottom = 12;
    status.fills = [];
    status.appendChild(
      makeTokenText(
        "9:41",
        12,
        "Regular",
        "foreground",
        varMap,
        "Time",
        sansFamily,
      ),
    );
    status.appendChild(
      makeTokenText(
        "•••",
        12,
        "Regular",
        "foreground",
        varMap,
        "Menu",
        sansFamily,
      ),
    );
    phone.appendChild(status);

    var inner = makeFrame("Content", "VERTICAL", 24, 20);
    stretchX(inner);
    inner.counterAxisAlignItems = "CENTER";
    inner.cornerRadius = 24;
    setFadedFills(inner, tokenPaint("muted", varMap), 0.4);
    phone.appendChild(inner);

    var intro = makeFrame("Intro", "VERTICAL", 8);
    stretchX(intro);
    intro.counterAxisAlignItems = "CENTER";
    intro.fills = [];
    intro.appendChild(
      makeTokenText(
        "Title",
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    intro.appendChild(
      makeWrappedText(
        "A short description of what happens next.",
        14,
        "Regular",
        "foreground",
        varMap,
        270,
        "Description",
        sansFamily,
      ),
    );
    inner.appendChild(intro);

    var glyph = makeFrame("Icon", "HORIZONTAL", 0);
    glyph.resize(80, 80);
    glyph.primaryAxisSizingMode = "FIXED";
    glyph.counterAxisSizingMode = "FIXED";
    glyph.primaryAxisAlignItems = "CENTER";
    glyph.counterAxisAlignItems = "CENTER";
    glyph.cornerRadius = 16;
    glyph.fills = tokenPaint("background", varMap);
    glyph.appendChild(
      makeTokenText(
        "✦",
        24,
        "Regular",
        "foreground",
        varMap,
        "Glyph",
        sansFamily,
      ),
    );
    inner.appendChild(glyph);

    var ready = makeFrame("Ready", "VERTICAL", 4);
    stretchX(ready);
    ready.counterAxisAlignItems = "CENTER";
    ready.fills = [];
    ready.appendChild(
      makeTokenText(
        "You're ready to go",
        16,
        sansMediumStyle,
        "foreground",
        varMap,
        "Ready Title",
        sansMediumFamily,
      ),
    );
    ready.appendChild(
      makeTokenText(
        "Tap the button below to continue.",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Ready Description",
        sansFamily,
      ),
    );
    inner.appendChild(ready);

    var cta = buttonInstance("Default", "Default", "Get started");
    if (cta) {
      try {
        cta.primaryAxisSizingMode = "FIXED";
        cta.resize(312, cta.height);
      } catch (e) {
        /* keep the natural width */
      }
      inner.appendChild(cta);
    }

    return card;
  }

  function docSpecRow(label: string, values: string[]): FrameNode {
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
        varMap,
        "Label",
        sansFamily,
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
          varMap,
          "Value",
          sansFamily,
        ),
      );
    }
    row.appendChild(valueCell);
    return row;
  }

  function buildButtonDocsPage(): FrameNode {
    var page = makeFrame(
      projectName + " · Button Documentation",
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
    brand.appendChild(irohaLogo(64));
    brand.appendChild(
      makeTokenText(
        projectName + " Design System",
        24,
        sansMediumStyle,
        "foreground",
        varMap,
        "Project",
        sansMediumFamily,
      ),
    );
    head.appendChild(brand);
    var crumb = makeFrame("Breadcrumb", "HORIZONTAL", 10);
    crumb.counterAxisAlignItems = "CENTER";
    crumb.fills = [];
    crumb.appendChild(
      makeTokenText(
        projectName,
        14,
        "Regular",
        "muted-foreground",
        varMap,
        "Root",
        sansFamily,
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
        sansFamily,
      ),
    );
    crumb.appendChild(
      makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14),
    );
    crumb.appendChild(
      makeTokenText(
        "Button",
        14,
        "Regular",
        "foreground",
        varMap,
        "Current",
        sansFamily,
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
    previewCard.appendChild(
      buttonPreview("Default", "Default", { label: "Button" }),
    );
    hero.appendChild(previewCard);

    var heroText = makeFrame("Intro", "VERTICAL", 12);
    stretchX(heroText);
    heroText.counterAxisAlignItems = "CENTER";
    heroText.fills = [];
    heroText.appendChild(
      makeTokenText(
        "Buttons",
        40,
        sansMediumStyle,
        "foreground",
        varMap,
        "Title",
        sansMediumFamily,
      ),
    );
    var heroDescription = makeWrappedText(
      "A button is an interactive element that triggers an action.",
      16,
      "Regular",
      "foreground",
      varMap,
      500,
      "Description",
      sansFamily,
    );
    heroDescription.textAlignHorizontal = "CENTER";
    heroText.appendChild(heroDescription);
    hero.appendChild(heroText);
    page.appendChild(hero);

    page.appendChild(docSeparator());

    // Overview.
    var tileSmall = 357.33;
    var tileTiny = 262;
    var sizes = docGrid([
      docRow([
        docTile("Large", buttonPreview("Default", "Lg"), tileSmall),
        docTile("Medium", buttonPreview("Default", "Default"), tileSmall),
        docTile("Small", buttonPreview("Default", "Sm"), tileSmall),
      ]),
    ]);
    var types = docGrid([
      docRow([
        docTile("Primary", buttonPreview("Default", "Default"), tileSmall),
        docTile("Secondary", buttonPreview("Secondary", "Default"), tileSmall),
        docTile("Outline", buttonPreview("Outline", "Default"), tileSmall),
      ]),
      docRow([
        docTile("Ghost", buttonPreview("Ghost", "Default"), tileSmall),
        docTile(
          "Destructive",
          buttonPreview("Destructive", "Default"),
          tileSmall,
        ),
        docTile("Link", buttonPreview("Link", "Default"), tileSmall),
      ]),
    ]);
    var labels = docGrid([
      docRow([
        docTile("Text", buttonPreview("Default", "Default"), tileTiny),
        docTile(
          "Left icon + text",
          buttonPreview("Default", "Default", { leftIcon: true }),
          tileTiny,
        ),
        docTile(
          "Right icon + text",
          buttonPreview("Default", "Default", { rightIcon: true }),
          tileTiny,
        ),
        docTile(
          "Icon",
          buttonPreview("Default", "Default", { iconOnly: true }),
          tileTiny,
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
          docTile("Active", buttonPreview("Default", "Default"), tileSmall),
          docTile(
            "Hover",
            buttonPreview("Default", "Default", { hover: true }),
            tileSmall,
          ),
          docTile(
            "Disabled",
            buttonPreview("Default", "Default", { disabled: true }),
            tileSmall,
          ),
        ]),
      ]),
    );
    var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
    overviewGroups.fills = [];
    stretchX(overviewGroups);
    overviewGroups.appendChild(docGroup("Sizes", sizes));
    overviewGroups.appendChild(docGroup("Types", types));
    overviewGroups.appendChild(docGroup("Label Types", labels));
    overviewGroups.appendChild(docGroup("Interactions", statesHead));
    page.appendChild(docSection("Overview", null, [overviewGroups]));

    page.appendChild(docSeparator());

    // Example · a real Button instance inside the phone mockup.
    page.appendChild(docSection("Example", null, [docExampleCard()]));

    // On surfaces.
    var surfacePrimary = makeFrame("Surface · Primary", "HORIZONTAL", 0);
    surfacePrimary.resize(tileSmall, tileSmall);
    surfacePrimary.primaryAxisSizingMode = "FIXED";
    surfacePrimary.counterAxisSizingMode = "FIXED";
    surfacePrimary.primaryAxisAlignItems = "CENTER";
    surfacePrimary.counterAxisAlignItems = "CENTER";
    surfacePrimary.cornerRadius = 24;
    surfacePrimary.fills = tokenPaint("primary", varMap);
    surfacePrimary.appendChild(buttonPreview("Secondary", "Default"));

    var surfaceSecondary = makeFrame("Surface · Secondary", "HORIZONTAL", 0);
    surfaceSecondary.resize(tileSmall, tileSmall);
    surfaceSecondary.primaryAxisSizingMode = "FIXED";
    surfaceSecondary.counterAxisSizingMode = "FIXED";
    surfaceSecondary.primaryAxisAlignItems = "CENTER";
    surfaceSecondary.counterAxisAlignItems = "CENTER";
    surfaceSecondary.cornerRadius = 24;
    surfaceSecondary.fills = tokenPaint("secondary", varMap);
    surfaceSecondary.appendChild(buttonPreview("Default", "Default"));

    var surfaceMuted = makeFrame("Surface · Muted", "HORIZONTAL", 0);
    surfaceMuted.resize(tileSmall, tileSmall);
    surfaceMuted.primaryAxisSizingMode = "FIXED";
    surfaceMuted.counterAxisSizingMode = "FIXED";
    surfaceMuted.primaryAxisAlignItems = "CENTER";
    surfaceMuted.counterAxisAlignItems = "CENTER";
    surfaceMuted.cornerRadius = 24;
    surfaceMuted.fills = tokenPaint("muted", varMap);
    surfaceMuted.appendChild(buttonPreview("Outline", "Default"));

    var surfaces = makeFrame("Surfaces", "HORIZONTAL", 24);
    surfaces.fills = [];
    stretchX(surfaces);
    surfaces.appendChild(surfacePrimary);
    surfaces.appendChild(surfaceSecondary);
    surfaces.appendChild(surfaceMuted);
    page.appendChild(
      docSection(
        "On surfaces",
        "The same button adapts to the surface it sits on.",
        [surfaces],
      ),
    );

    page.appendChild(docSeparator());

    // Specs.
    var specs = makeFrame("Specs", "VERTICAL", 0);
    stretchX(specs);
    specs.fills = [];
    specs.appendChild(docSeparator());
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Sizes", values: ["Large", "Medium", "Small", "Icon"] },
      {
        label: "Variants",
        values: [
          "Primary",
          "Secondary",
          "Outline",
          "Ghost",
          "Destructive",
          "Link",
        ],
      },
      { label: "State", values: ["Rest", "Hover", "Disabled"] },
      {
        label: "Label Type",
        values: ["Text", "Left icon + Text", "Right icon + Text", "Icon"],
      },
      { label: "Text Value", values: ["Button (default text)"] },
      { label: "Icon", values: ["True", "False"] },
    ];
    for (var sri = 0; sri < specRows.length; sri++) {
      specs.appendChild(docSpecRow(specRows[sri].label, specRows[sri].values));
      specs.appendChild(docSeparator());
    }
    page.appendChild(docSection("Specs", null, [specs]));

    applyDocLineHeights(page);
    return page;
  }
  return buildButtonDocsPage();
}
