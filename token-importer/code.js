(() => {
  // src/lib/color.ts
  function hexToRgb(hex) {
    var n = parseInt(hex.replace("#", "").slice(0, 6), 16);
    return {
      r: (n >> 16 & 255) / 255,
      g: (n >> 8 & 255) / 255,
      b: (n & 255) / 255
    };
  }
  function parseColor(hex) {
    var h = (hex || "#000000").replace("#", "");
    var rgb = hexToRgb("#" + h.slice(0, 6));
    var a = h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
    return { r: rgb.r, g: rgb.g, b: rgb.b, a };
  }
  function solid(hex) {
    return [{ type: "SOLID", color: hexToRgb(hex) }];
  }
  function tokenPaint(token, varMap, fallback) {
    var v = varMap[token];
    var hex = currentLightHex[token] || fallback || "#000000";
    if (v) {
      try {
        return [
          figma.variables.setBoundVariableForPaint({ type: "SOLID", color: hexToRgb(hex) }, "color", v)
        ];
      } catch (e) {}
    }
    return solid(hex);
  }
  function tokenHex(token, fallback) {
    return currentLightHex[token] || fallback;
  }
  function tintPaint(token, opacity, fallback, baseToken) {
    var fg = hexToRgb(tokenHex(token, fallback));
    var bg = hexToRgb(currentLightHex[baseToken || "background"] || "#FFFFFF");
    return [
      {
        type: "SOLID",
        color: {
          r: bg.r + (fg.r - bg.r) * opacity,
          g: bg.g + (fg.g - bg.g) * opacity,
          b: bg.b + (fg.b - bg.b) * opacity
        }
      }
    ];
  }
  function fade(paints, opacity) {
    var out = [];
    for (var i = 0;i < paints.length; i++) {
      var p = paints[i];
      if (p.type === "SOLID") {
        var copy = { ...p, opacity };
        out.push(copy);
      } else {
        out.push(p);
      }
    }
    return out;
  }
  var fadedFillTargets = [];
  function opaqueFallback(paints, opacity) {
    var bg = hexToRgb(currentLightHex["background"] || "#FFFFFF");
    var out = [];
    for (var i = 0;i < paints.length; i++) {
      var p = paints[i];
      if (p.type !== "SOLID") {
        out.push(p);
        continue;
      }
      out.push({
        type: "SOLID",
        color: {
          r: bg.r + (p.color.r - bg.r) * opacity,
          g: bg.g + (p.color.g - bg.g) * opacity,
          b: bg.b + (p.color.b - bg.b) * opacity
        }
      });
    }
    return out;
  }
  function queueFadedTarget(node, paints, opacity) {
    fadedFillTargets.push({
      node,
      opacity,
      fallback: opaqueFallback(paints, opacity)
    });
  }
  function queueFadedFills(node, opacity) {
    var fills = node.fills;
    if (Array.isArray(fills))
      queueFadedTarget(node, fills, opacity);
  }
  function setFadedFills(node, paints, opacity) {
    node.fills = paints;
    queueFadedTarget(node, paints, opacity);
  }
  async function flushFadedFills() {
    if (!fadedFillTargets.length)
      return;
    var targets = fadedFillTargets;
    fadedFillTargets = [];
    await new Promise(function(resolve) {
      setTimeout(resolve, 0);
    });
    for (var i = 0;i < targets.length; i++) {
      var t = targets[i];
      var current = t.node.fills;
      if (!Array.isArray(current)) {
        t.node.fills = t.fallback;
        continue;
      }
      t.node.fills = fade(current, t.opacity);
      var applied = t.node.fills;
      var ok = Array.isArray(applied) && applied.length > 0;
      if (ok) {
        for (var j = 0;j < applied.length; j++) {
          var p = applied[j];
          if (p.type !== "SOLID")
            continue;
          var paintOpacity = p.opacity == null ? 1 : p.opacity;
          if (Math.abs(paintOpacity - t.opacity) > 0.001) {
            ok = false;
            break;
          }
        }
      }
      if (!ok)
        t.node.fills = t.fallback;
    }
  }
  var currentLightHex = {};

  // src/lib/text.ts
  function makeTokenText(chars, size, style, token, varMap, name, family, fallback) {
    var t = figma.createText();
    t.fontName = { family: family || "Inter", style };
    t.fontSize = size;
    t.characters = chars;
    t.fills = tokenPaint(token, varMap, fallback);
    if (name)
      t.name = name;
    return t;
  }
  function normalizeFontStyle(style) {
    return String(style || "Regular").replace(/SemiBold/gi, "Semi Bold").replace(/ExtraLight/gi, "Extra Light").replace(/ExtraBold/gi, "Extra Bold");
  }
  function figmaFontCandidates(family) {
    var list = [];
    if (!family)
      return ["Inter"];
    list.push(family);
    var stripped = family.replace(/\s+Variable$/i, "").trim();
    if (stripped && list.indexOf(stripped) < 0)
      list.push(stripped);
    var lower = family.toLowerCase();
    if (lower.indexOf("inter") >= 0 && list.indexOf("Inter") < 0)
      list.push("Inter");
    if (list.indexOf("Inter") < 0)
      list.push("Inter");
    return list;
  }
  async function loadFigmaFont(family, style) {
    var families = figmaFontCandidates(family);
    var normalized = normalizeFontStyle(style);
    var styles = [normalized];
    if (style && styles.indexOf(style) < 0)
      styles.push(style);
    if (styles.indexOf("Regular") < 0)
      styles.push("Regular");
    for (var f = 0;f < families.length; f++) {
      for (var s = 0;s < styles.length; s++) {
        try {
          await figma.loadFontAsync({ family: families[f], style: styles[s] });
          return { family: families[f], style: styles[s] };
        } catch (e) {}
      }
    }
    return null;
  }

  // src/lib/nodes.ts
  function makeFrame(name, mode, gap, pad, padY) {
    var f = figma.createFrame();
    f.name = name;
    f.layoutMode = mode;
    if (mode !== "NONE") {
      f.itemSpacing = gap || 0;
      f.primaryAxisSizingMode = "AUTO";
      f.counterAxisSizingMode = "AUTO";
    }
    f.fills = [];
    if (pad)
      f.paddingLeft = f.paddingRight = f.paddingTop = f.paddingBottom = pad;
    if (pad != null && padY != null)
      f.paddingTop = f.paddingBottom = padY;
    return f;
  }
  function makeText(chars, size, style, hex, name, family) {
    var t = figma.createText();
    t.fontName = { family: family || "Inter", style };
    t.fontSize = size;
    t.characters = chars;
    t.fills = solid(hex);
    if (name)
      t.name = name;
    return t;
  }
  function makeWrappedText(chars, size, style, token, varMap, width, name, family, fallback) {
    var t = makeTokenText(chars, size, style, token, varMap, name, family, fallback);
    t.textAutoResize = "HEIGHT";
    t.resize(Math.max(width, 1), Math.max(size * 1.4, 12));
    return t;
  }
  function makeSectionFrame(name, title, description) {
    var f = makeFrame(name, "VERTICAL", 0, 48);
    f.cornerRadius = 24;
    f.fills = solid("#F1F5F9");
    var header = makeFrame("Header", "VERTICAL", 6);
    header.fills = [];
    header.appendChild(makeText(title, 20, "Bold", "#0F172A", "Title"));
    header.appendChild(makeText(description, 13, "Regular", "#64748B", "Description"));
    f.appendChild(header);
    var sep = figma.createRectangle();
    sep.name = "Separator";
    sep.fills = solid("#E2E8F0");
    sep.resize(100, 1);
    sep.layoutAlign = "STRETCH";
    f.appendChild(sep);
    f.itemSpacing = 16;
    return f;
  }

  // src/importer/components/badge.ts
  var BADGE_VARIANTS = [
    { name: "Default", bg: "primary", fg: "primary-foreground", border: null },
    {
      name: "Secondary",
      bg: "secondary",
      fg: "secondary-foreground",
      border: null
    },
    {
      name: "Destructive",
      bg: "destructive",
      fg: "destructive-foreground",
      border: null
    },
    { name: "Outline", bg: null, fg: "foreground", border: "border" }
  ];
  function buildBadgeSection(ctx) {
    var varMap = ctx.varMap;
    var sansSemiboldFamily = ctx.sansSemiboldFamily;
    var sansSemiboldStyle = ctx.sansSemiboldStyle;
    var badgeComps = [];
    for (var bv of BADGE_VARIANTS) {
      var bComp = figma.createComponent();
      bComp.name = "Variant=" + bv.name;
      bComp.layoutMode = "HORIZONTAL";
      bComp.primaryAxisSizingMode = "AUTO";
      bComp.counterAxisSizingMode = "AUTO";
      bComp.primaryAxisAlignItems = "CENTER";
      bComp.counterAxisAlignItems = "CENTER";
      bComp.paddingLeft = bComp.paddingRight = 10;
      bComp.paddingTop = bComp.paddingBottom = 3;
      bComp.cornerRadius = 999;
      bComp.fills = bv.bg ? tokenPaint(bv.bg, varMap) : [];
      bComp.strokes = bv.border ? tokenPaint(bv.border, varMap) : [];
      bComp.strokeWeight = bv.border ? 1 : 0;
      bComp.strokeAlign = "INSIDE";
      var bLabelProp = bComp.addComponentProperty("Label", "TEXT", "Badge");
      var bTxt = figma.createText();
      bTxt.name = "Label";
      bTxt.fontName = { family: sansSemiboldFamily, style: sansSemiboldStyle };
      bTxt.fontSize = 12;
      bTxt.characters = "Badge";
      bTxt.fills = tokenPaint(bv.fg, varMap);
      bComp.appendChild(bTxt);
      bTxt.componentPropertyReferences = { characters: bLabelProp };
      badgeComps.push(bComp);
    }
    if (badgeComps.length) {
      var badgeSet = figma.combineAsVariants(badgeComps, figma.currentPage);
      badgeSet.name = "Badge";
      badgeSet.fills = [];
      badgeSet.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
      badgeSet.strokeWeight = 2;
      badgeSet.dashPattern = [8, 4];
      badgeSet.strokeAlign = "INSIDE";
      var bPad = 32, bGap = 16, bX = bPad, bMaxH = 0;
      for (var ci2 = 0;ci2 < badgeSet.children.length; ci2++) {
        var ch2 = badgeSet.children[ci2];
        ch2.primaryAxisSizingMode = "AUTO";
        ch2.counterAxisSizingMode = "AUTO";
        ch2.x = bX;
        ch2.y = bPad;
        bX += ch2.width + bGap;
        if (ch2.height > bMaxH)
          bMaxH = ch2.height;
      }
      badgeSet.resize(bX - bGap + bPad, bMaxH + bPad * 2);
      var frameBadge = makeSectionFrame("Badge", "Badge", "Default shadcn variants bound to the design tokens");
      frameBadge.appendChild(badgeSet);
      ctx.root.appendChild(frameBadge);
    }
  }

  // src/importer/components/button.ts
  var BUTTON_SIZES = [
    { name: "Sm", px: 12, height: 32, font: 14, gap: 4 },
    { name: "Default", px: 12, height: 36, font: 14, gap: 6 },
    { name: "Lg", px: 16, height: 40, font: 14, gap: 6 }
  ];
  var BUTTON_VARIANTS = [
    {
      name: "Default",
      bg: "primary",
      fg: "primary-foreground",
      border: null,
      fadeBg: 1
    },
    {
      name: "Secondary",
      bg: "secondary",
      fg: "secondary-foreground",
      border: "border",
      fadeBg: 1
    },
    {
      name: "Outline",
      bg: "background",
      fg: "foreground",
      border: "border",
      fadeBg: 1
    },
    { name: "Ghost", bg: null, fg: "foreground", border: null, fadeBg: 1 },
    {
      name: "Destructive",
      bg: "destructive",
      fg: "destructive-foreground",
      border: null,
      fadeBg: 1
    },
    { name: "Link", bg: null, fg: "primary", border: null, fadeBg: 1 }
  ];
  function buildButtonSection(ctx) {
    var varMap = ctx.varMap;
    var sansMediumFamily = ctx.sansMediumFamily;
    var sansMediumStyle = ctx.sansMediumStyle;
    var btnComps = [];
    var btnCompMap = {};
    for (var variant of BUTTON_VARIANTS) {
      for (var size of BUTTON_SIZES) {
        var comp = figma.createComponent();
        comp.name = "Variant=" + variant.name + ", Size=" + size.name;
        comp.layoutMode = "HORIZONTAL";
        comp.primaryAxisSizingMode = "AUTO";
        comp.counterAxisSizingMode = "AUTO";
        comp.primaryAxisAlignItems = "CENTER";
        comp.counterAxisAlignItems = "CENTER";
        comp.itemSpacing = size.gap;
        comp.paddingLeft = comp.paddingRight = size.px;
        comp.paddingTop = comp.paddingBottom = 0;
        comp.minHeight = size.height;
        comp.cornerRadius = 32;
        var bgPaints = variant.bg ? tokenPaint(variant.bg, varMap) : [];
        if (variant.fadeBg < 1) {
          setFadedFills(comp, bgPaints, variant.fadeBg);
        } else {
          comp.fills = bgPaints;
        }
        comp.strokes = variant.border ? tokenPaint(variant.border, varMap) : [];
        comp.strokeWeight = variant.border ? 1 : 0;
        comp.strokeAlign = "INSIDE";
        var labelProp = comp.addComponentProperty("Label", "TEXT", "Button");
        var txt = figma.createText();
        txt.name = "Label";
        txt.fontName = { family: sansMediumFamily, style: sansMediumStyle };
        txt.fontSize = size.font;
        txt.lineHeight = { unit: "PIXELS", value: 20 };
        txt.characters = "Button";
        txt.fills = tokenPaint(variant.fg, varMap);
        comp.appendChild(txt);
        txt.componentPropertyReferences = { characters: labelProp };
        btnComps.push(comp);
        btnCompMap[variant.name + "|" + size.name] = comp;
      }
    }
    if (btnComps.length) {
      var btnSet = figma.combineAsVariants(btnComps, figma.currentPage);
      btnSet.name = "Button";
      btnSet.fills = [];
      btnSet.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
      btnSet.strokeWeight = 2;
      btnSet.dashPattern = [8, 4];
      btnSet.strokeAlign = "INSIDE";
      var sizeOrder = { Sm: 0, Default: 1, Lg: 2 };
      var byVariant = {};
      for (var ci = 0;ci < btnSet.children.length; ci++) {
        var ch = btnSet.children[ci];
        ch.primaryAxisSizingMode = "AUTO";
        ch.counterAxisSizingMode = "AUTO";
        var vk = (ch.name.match(/Variant=([^,]+)/) || [])[1] || "Other";
        if (!byVariant[vk])
          byVariant[vk] = [];
        byVariant[vk].push(ch);
      }
      var padH = 32, padV = 32, colGap = 16, rowGap = 20;
      var curY = padV, maxRowWidth = 0;
      for (var variant2 of BUTTON_VARIANTS) {
        var rowNodes = (byVariant[variant2.name] || []).sort(function(a, b) {
          var sa = (a.name.match(/Size=(\w+)/) || [])[1] || "Default";
          var sb = (b.name.match(/Size=(\w+)/) || [])[1] || "Default";
          return (sizeOrder[sa] || 1) - (sizeOrder[sb] || 1);
        });
        var curX = padH, maxH = 0;
        for (var node of rowNodes) {
          node.x = curX;
          node.y = curY;
          curX += node.width + colGap;
          if (node.height > maxH)
            maxH = node.height;
        }
        var rowWidth = curX - colGap + padH;
        if (rowWidth > maxRowWidth)
          maxRowWidth = rowWidth;
        curY += maxH + rowGap;
      }
      btnSet.resize(maxRowWidth, curY - rowGap + padV);
      var frameBtn = makeSectionFrame("Button", "Button", "Default shadcn variants bound to the design tokens");
      frameBtn.appendChild(btnSet);
      ctx.root.appendChild(frameBtn);
    }
    return { comps: btnComps, map: btnCompMap };
  }

  // src/lib/icons.ts
  function makeGlyph(name, data, hex, size) {
    var v = figma.createVector();
    v.name = name;
    v.vectorPaths = [{ windingRule: "NONZERO", data }];
    v.fills = solid(hex);
    v.strokes = [];
    v.resize(size || 16, size || 16);
    return v;
  }
  var LUCIDE_ICONS = {
    "chevron-down": "M 6 9 L 12 15 L 18 9",
    "chevron-up": "M 18 15 L 12 9 L 6 15",
    "chevron-right": "M 9 18 L 15 12 L 9 6",
    "chevron-left": "M 15 18 L 9 12 L 15 6",
    check: "M 20 6 L 9 17 L 4 12",
    x: "M 18 6 L 6 18 M 6 6 L 18 18",
    minus: "M 5 12 L 19 12",
    plus: "M 5 12 L 19 12 M 12 5 L 12 19",
    "arrow-right": "M 5 12 L 19 12 M 12 5 L 19 12 L 12 19",
    "arrow-up-right": "M 7 17 L 17 7 M 7 7 L 17 7 L 17 17",
    info: "M 22 12 A 10 10 0 1 1 2 12 A 10 10 0 1 1 22 12 " + "M 12 16 L 12 12 M 12 8 L 12.01 8",
    "circle-alert": "M 22 12 A 10 10 0 1 1 2 12 A 10 10 0 1 1 22 12 " + "M 12 8 L 12 12 M 12 16 L 12.01 16",
    "triangle-alert": "M 21.73 18 L 13.73 4 A 2 2 0 0 0 10.27 4 L 2.27 18 " + "A 2 2 0 0 0 4 21 L 20 21 A 2 2 0 0 0 21.73 18 Z " + "M 12 9 L 12 13 M 12 17 L 12.01 17",
    "trash-2": "M 3 6 L 21 6 M 19 6 L 19 20 A 2 2 0 0 1 17 22 L 7 22 " + "A 2 2 0 0 1 5 20 L 5 6 M 8 6 L 8 4 A 2 2 0 0 1 10 2 " + "L 14 2 A 2 2 0 0 1 16 4 L 16 6 M 10 11 L 10 17 M 14 11 L 14 17",
    ellipsis: "M 13 12 A 1 1 0 1 1 11 12 A 1 1 0 1 1 13 12 " + "M 20 12 A 1 1 0 1 1 18 12 A 1 1 0 1 1 20 12 " + "M 6 12 A 1 1 0 1 1 4 12 A 1 1 0 1 1 6 12"
  };
  function scaleIconPath(data, factor) {
    var parts = data.split(" ");
    var out = [];
    var cmd = "";
    var arg = 0;
    for (var i = 0;i < parts.length; i++) {
      var p = parts[i];
      if (p === "M" || p === "L" || p === "A" || p === "Z") {
        cmd = p;
        arg = 0;
        out.push(p);
        continue;
      }
      var n = parseFloat(p);
      var scale = cmd !== "A" || arg === 0 || arg === 1 || arg === 5 || arg === 6;
      out.push(scale ? String(Math.round(n * factor * 100) / 100) : p);
      arg++;
    }
    return out.join(" ");
  }
  function svgColor(hex) {
    var c = parseColor(hex);
    var r = Math.round(c.r * 255);
    var g = Math.round(c.g * 255);
    var b = Math.round(c.b * 255);
    if (c.a >= 1)
      return "rgb(" + r + "," + g + "," + b + ")";
    return "rgba(" + r + "," + g + "," + b + "," + Math.round(c.a * 100) / 100 + ")";
  }
  function makeIcon(name, hex, size) {
    var s = size || 16;
    var data = LUCIDE_ICONS[name] || LUCIDE_ICONS["x"];
    var weight = Math.max(1, Math.round(s * 2 / 24 * 100) / 100);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + s + '" height="' + s + '" viewBox="0 0 ' + s + " " + s + '" fill="none" stroke="' + svgColor(hex) + '" stroke-width="' + weight + '" stroke-linecap="round" stroke-linejoin="round">' + '<path d="' + scaleIconPath(data, s / 24) + '"/></svg>';
    var node = figma.createNodeFromSvg(svg);
    node.name = name;
    node.fills = [];
    node.strokes = [];
    node.clipsContent = false;
    return node;
  }

  // src/importer/components/accordion.ts
  var ACCORDION_STATES = ["Collapsed", "Expanded"];
  var ACCORDION_CONTENTS = ["Title", "Title + Description"];
  function buildAccordionSection(ctx) {
    var varMap = ctx.varMap;
    var sansFamily = ctx.sansFamily;
    var sansMediumFamily = ctx.sansMediumFamily;
    var sansMediumStyle = ctx.sansMediumStyle;
    var comps = [];
    var map = {};
    for (var si = 0;si < ACCORDION_STATES.length; si++) {
      var state = ACCORDION_STATES[si];
      for (var ci = 0;ci < ACCORDION_CONTENTS.length; ci++) {
        var content = ACCORDION_CONTENTS[ci];
        var withDescription = content === "Title + Description";
        var comp = figma.createComponent();
        comp.name = "State=" + state + ", Content=" + content;
        comp.layoutMode = "VERTICAL";
        comp.resize(320, 1);
        comp.primaryAxisSizingMode = "AUTO";
        comp.counterAxisSizingMode = "FIXED";
        comp.itemSpacing = 0;
        comp.paddingLeft = comp.paddingRight = 0;
        comp.paddingTop = comp.paddingBottom = 0;
        comp.fills = [];
        comp.clipsContent = true;
        comp.strokes = tokenPaint("border", varMap);
        comp.strokeWeight = 1;
        comp.strokeAlign = "INSIDE";
        comp.strokeTopWeight = 0;
        comp.strokeRightWeight = 0;
        comp.strokeBottomWeight = 1;
        comp.strokeLeftWeight = 0;
        if (state === "Expanded") {
          setFadedFills(comp, tokenPaint("muted", varMap), 0.5);
        }
        var trigger = makeFrame("Trigger", "HORIZONTAL", 24);
        trigger.primaryAxisSizingMode = "FIXED";
        trigger.counterAxisSizingMode = "AUTO";
        trigger.layoutAlign = "STRETCH";
        trigger.primaryAxisAlignItems = "MIN";
        trigger.counterAxisAlignItems = "MIN";
        trigger.paddingLeft = trigger.paddingRight = 16;
        trigger.paddingTop = trigger.paddingBottom = 16;
        trigger.fills = [];
        var textCol = makeFrame("Text", "VERTICAL", 2);
        textCol.primaryAxisSizingMode = "AUTO";
        textCol.counterAxisSizingMode = "FIXED";
        textCol.layoutGrow = 1;
        textCol.fills = [];
        var titleText = makeTokenText("Question", 14, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily);
        titleText.textAutoResize = "HEIGHT";
        titleText.layoutAlign = "STRETCH";
        titleText.lineHeight = { unit: "PIXELS", value: 20 };
        textCol.appendChild(titleText);
        if (withDescription) {
          var descriptionText = makeTokenText("Short supporting text.", 12, "Regular", "foreground", varMap, "Description", sansFamily);
          descriptionText.textAutoResize = "HEIGHT";
          descriptionText.layoutAlign = "STRETCH";
          descriptionText.lineHeight = { unit: "PIXELS", value: 16 };
          textCol.appendChild(descriptionText);
        }
        trigger.appendChild(textCol);
        trigger.appendChild(makeIcon(state === "Expanded" ? "chevron-up" : "chevron-down", tokenHex("muted-foreground", "#737373"), 16));
        comp.appendChild(trigger);
        if (state === "Expanded") {
          var panel = makeFrame("Panel", "VERTICAL", 0);
          panel.primaryAxisSizingMode = "AUTO";
          panel.counterAxisSizingMode = "FIXED";
          panel.layoutAlign = "STRETCH";
          panel.paddingLeft = panel.paddingRight = 16;
          panel.paddingTop = 0;
          panel.paddingBottom = 16;
          panel.fills = [];
          var bodyText = makeTokenText("Answer content.", 14, "Regular", "foreground", varMap, "Content", sansFamily);
          bodyText.textAutoResize = "HEIGHT";
          bodyText.layoutAlign = "STRETCH";
          bodyText.lineHeight = { unit: "PIXELS", value: 20 };
          panel.appendChild(bodyText);
          comp.appendChild(panel);
        }
        comps.push(comp);
        map[state + "|" + content] = comp;
      }
    }
    if (comps.length) {
      var set = figma.combineAsVariants(comps, figma.currentPage);
      set.name = "Accordion";
      set.fills = [];
      set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
      set.strokeWeight = 2;
      set.dashPattern = [8, 4];
      set.strokeAlign = "INSIDE";
      var pad = 32;
      var gap = 24;
      var cellW = 320;
      var maxRowH = [];
      for (var r = 0;r < ACCORDION_STATES.length; r++)
        maxRowH.push(0);
      for (var ck = 0;ck < comps.length; ck++) {
        comps[ck].primaryAxisSizingMode = "AUTO";
        comps[ck].counterAxisSizingMode = "FIXED";
      }
      for (var k = 0;k < comps.length; k++) {
        var row = Math.floor(k / ACCORDION_CONTENTS.length);
        if (comps[k].height > maxRowH[row])
          maxRowH[row] = comps[k].height;
      }
      var cursorY = pad;
      for (var r2 = 0;r2 < ACCORDION_STATES.length; r2++) {
        for (var c2 = 0;c2 < ACCORDION_CONTENTS.length; c2++) {
          var node = comps[r2 * ACCORDION_CONTENTS.length + c2];
          node.x = pad + c2 * (cellW + gap);
          node.y = cursorY;
        }
        cursorY += maxRowH[r2] + gap;
      }
      var setW = pad * 2 + cellW * ACCORDION_CONTENTS.length + gap;
      var setH = cursorY - gap + pad;
      set.resize(setW, setH);
      var frameAccordion = makeSectionFrame("Accordion", "Accordion", "Expandable sections bound to the design tokens");
      frameAccordion.appendChild(set);
      ctx.root.appendChild(frameAccordion);
    }
    return { comps, map };
  }

  // src/importer/components/alert.ts
  var ALERT_VARIANTS = ["Default", "Destructive"];
  var ALERT_CONTENTS = ["Title", "Title + Description"];
  var ALERT_ICONS = [false, true];
  var ALERT_ACTIONS = [false, true];
  function alertComponentKey(variant, icon, content, action) {
    return variant + "|" + (icon ? "Icon" : "NoIcon") + "|" + content + "|" + (action ? "Action" : "NoAction");
  }
  function setNestedText(root, name, text) {
    try {
      var node = root.findOne(function(n) {
        return n.type === "TEXT" && n.name === name;
      });
      if (node)
        node.characters = text;
    } catch (e) {}
  }
  function buildAlertSection(ctx) {
    var varMap = ctx.varMap;
    var sansFamily = ctx.sansFamily;
    var sansMediumFamily = ctx.sansMediumFamily;
    var sansMediumStyle = ctx.sansMediumStyle;
    var comps = [];
    var map = {};
    var metas = [];
    var actionComp = ctx.btnCompMap["Outline|Sm"] || null;
    for (var vi = 0;vi < ALERT_VARIANTS.length; vi++) {
      var variant = ALERT_VARIANTS[vi];
      var destructive = variant === "Destructive";
      for (var ii = 0;ii < ALERT_ICONS.length; ii++) {
        var withIcon = ALERT_ICONS[ii];
        for (var ai = 0;ai < ALERT_ACTIONS.length; ai++) {
          var withAction = ALERT_ACTIONS[ai];
          for (var ci = 0;ci < ALERT_CONTENTS.length; ci++) {
            var content = ALERT_CONTENTS[ci];
            var withDescription = content === "Title + Description";
            var comp = figma.createComponent();
            comp.name = "Variant=" + variant + ", Icon=" + (withIcon ? "True" : "False") + ", Content=" + content + ", Action=" + (withAction ? "Button" : "None");
            comp.layoutMode = "VERTICAL";
            comp.resize(320, 1);
            comp.primaryAxisSizingMode = "AUTO";
            comp.counterAxisSizingMode = "FIXED";
            comp.counterAxisAlignItems = "MIN";
            comp.itemSpacing = 0;
            comp.paddingLeft = comp.paddingRight = 16;
            comp.paddingTop = comp.paddingBottom = 12;
            comp.cornerRadius = 16;
            comp.fills = tokenPaint("card", varMap);
            comp.strokes = tokenPaint("border", varMap);
            comp.strokeWeight = 1;
            comp.strokeAlign = "INSIDE";
            var row = makeFrame("Content", "HORIZONTAL", 10);
            row.primaryAxisSizingMode = "FIXED";
            row.counterAxisSizingMode = "AUTO";
            row.layoutAlign = "STRETCH";
            row.counterAxisAlignItems = "MIN";
            row.fills = [];
            if (withIcon) {
              var iconWrap = makeFrame("Icon", "HORIZONTAL", 0);
              iconWrap.resize(16, 20);
              iconWrap.primaryAxisSizingMode = "FIXED";
              iconWrap.counterAxisSizingMode = "FIXED";
              iconWrap.primaryAxisAlignItems = "CENTER";
              iconWrap.counterAxisAlignItems = "CENTER";
              iconWrap.fills = [];
              var iconHex = tokenHex(destructive ? "destructive" : "card-foreground", destructive ? "#e7000b" : "#0a0a0a");
              var glyphs = [
                {
                  name: "Icon / Info",
                  icon: "info",
                  visible: !destructive
                },
                {
                  name: "Icon / Circle Alert",
                  icon: "circle-alert",
                  visible: destructive
                },
                {
                  name: "Icon / Triangle Alert",
                  icon: "triangle-alert",
                  visible: false
                }
              ];
              for (var gi = 0;gi < glyphs.length; gi++) {
                var glyph = makeIcon(glyphs[gi].icon, iconHex, 16);
                glyph.name = glyphs[gi].name;
                glyph.visible = glyphs[gi].visible;
                iconWrap.appendChild(glyph);
              }
              row.appendChild(iconWrap);
            }
            var textCol = makeFrame("Text", "VERTICAL", 2);
            textCol.primaryAxisSizingMode = "AUTO";
            textCol.counterAxisSizingMode = "FIXED";
            textCol.layoutGrow = 1;
            textCol.fills = [];
            var title = makeTokenText("Alert Title", 14, sansMediumStyle, destructive ? "destructive" : "card-foreground", varMap, "Title", sansMediumFamily);
            title.textAutoResize = "HEIGHT";
            title.layoutAlign = "STRETCH";
            title.lineHeight = { unit: "PIXELS", value: 20 };
            textCol.appendChild(title);
            if (withDescription) {
              var description = makeTokenText("This is an alert description.", 14, "Regular", destructive ? "destructive" : "muted-foreground", varMap, "Description", sansFamily);
              description.textAutoResize = "HEIGHT";
              description.layoutAlign = "STRETCH";
              description.lineHeight = { unit: "PIXELS", value: 20 };
              if (destructive) {
                setFadedFills(description, tokenPaint("destructive", varMap), 0.9);
              }
              textCol.appendChild(description);
            }
            row.appendChild(textCol);
            if (withAction && actionComp) {
              var action = actionComp.createInstance();
              action.name = "Alert Action";
              setNestedText(action, "Label", "Update");
              row.appendChild(action);
            }
            comp.appendChild(row);
            comps.push(comp);
            metas.push({
              comp,
              col: vi * ALERT_CONTENTS.length + ci,
              row: (withIcon ? 2 : 0) + (withAction ? 1 : 0)
            });
            map[alertComponentKey(variant, withIcon, content, withAction)] = comp;
          }
        }
      }
    }
    if (comps.length) {
      var set = figma.combineAsVariants(comps, figma.currentPage);
      set.name = "Alert";
      set.fills = [];
      set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
      set.strokeWeight = 2;
      set.dashPattern = [8, 4];
      set.strokeAlign = "INSIDE";
      for (var ck = 0;ck < comps.length; ck++) {
        comps[ck].primaryAxisSizingMode = "AUTO";
        comps[ck].counterAxisSizingMode = "FIXED";
      }
      var pad = 32;
      var gapX = 24;
      var gapY = 24;
      var cellW = 320;
      var rows = ALERT_ICONS.length * ALERT_ACTIONS.length;
      var rowHeights = [];
      for (var r = 0;r < rows; r++)
        rowHeights.push(0);
      for (var mi = 0;mi < metas.length; mi++) {
        if (metas[mi].comp.height > rowHeights[metas[mi].row]) {
          rowHeights[metas[mi].row] = metas[mi].comp.height;
        }
      }
      var rowY = [];
      var cursorY = pad;
      for (var r2 = 0;r2 < rows; r2++) {
        rowY.push(cursorY);
        cursorY += rowHeights[r2] + gapY;
      }
      for (var m2 = 0;m2 < metas.length; m2++) {
        metas[m2].comp.x = pad + metas[m2].col * (cellW + gapX);
        metas[m2].comp.y = rowY[metas[m2].row];
      }
      var setW = pad * 2 + cellW * ALERT_CONTENTS.length * 2 + gapX * (ALERT_CONTENTS.length * 2 - 1);
      var setH = cursorY - gapY + pad;
      set.resize(setW, setH);
      var frameAlert = makeSectionFrame("Alert", "Alert", "Inline messages bound to the design tokens");
      frameAlert.appendChild(set);
      ctx.root.appendChild(frameAlert);
    }
    return { comps, map };
  }

  // src/lib/shadows.ts
  function makeShadows(config, factor) {
    if (!config)
      return [];
    var color = parseColor(config.color || "#000000");
    color.a = typeof config.opacity === "number" ? config.opacity : 0.1;
    var base = {
      x: typeof config.x === "number" ? config.x : 0,
      y: typeof config.y === "number" ? config.y : 4,
      blur: typeof config.blur === "number" ? config.blur : 6,
      spread: typeof config.spread === "number" ? config.spread : -1
    };
    return [
      {
        type: "DROP_SHADOW",
        color,
        offset: {
          x: Math.round(base.x * factor),
          y: Math.round(base.y * factor)
        },
        radius: Math.max(Math.round(base.blur * factor), 0),
        spread: Math.round(base.spread * factor),
        visible: true,
        blendMode: "NORMAL"
      }
    ];
  }

  // src/importer/components/alert-dialog.ts
  var ALERT_DIALOG_VARIANTS = ["Default", "Destructive"];
  var ALERT_DIALOG_MEDIA = [false, true];
  var ALERT_DIALOG_SIZES = ["Default", "Small"];
  var ALERT_DIALOG_ACTIONS = ["Cancel + Confirm", "Confirm only"];
  var ALERT_DIALOG_WIDTHS = {
    Default: 448,
    Small: 320
  };
  function alertDialogKey(variant, media, size, actions) {
    return variant + "|" + (media ? "Media" : "NoMedia") + "|" + size + "|" + actions;
  }
  function setNestedText2(root, name, text) {
    try {
      var node = root.findOne(function(n) {
        return n.type === "TEXT" && n.name === name;
      });
      if (node)
        node.characters = text;
    } catch (e) {}
  }
  function buildAlertDialogSection(ctx) {
    var varMap = ctx.varMap;
    var sansFamily = ctx.sansFamily;
    var sansMediumFamily = ctx.sansMediumFamily;
    var sansMediumStyle = ctx.sansMediumStyle;
    var comps = [];
    var map = {};
    var metas = [];
    var cancelComp = ctx.btnCompMap["Outline|Default"] || null;
    var confirmComp = ctx.btnCompMap["Default|Default"] || null;
    var destructiveComp = ctx.btnCompMap["Destructive|Default"] || null;
    function mediaCircle(destructive2) {
      var media = makeFrame("Media", "VERTICAL", 0);
      media.resize(64, 64);
      media.primaryAxisSizingMode = "FIXED";
      media.counterAxisSizingMode = "FIXED";
      media.primaryAxisAlignItems = "CENTER";
      media.counterAxisAlignItems = "CENTER";
      media.cornerRadius = 32;
      if (destructive2) {
        media.fills = tintPaint("destructive", 0.1, "#e7000b", "popover");
      } else {
        media.fills = tokenPaint("muted", varMap);
      }
      media.appendChild(makeIcon("trash-2", tokenHex(destructive2 ? "destructive" : "popover-foreground", destructive2 ? "#e7000b" : "#0a0a0a"), 32));
      return media;
    }
    function button(comp2, name, label, grow) {
      if (!comp2)
        return null;
      var inst = comp2.createInstance();
      inst.name = name;
      setNestedText2(inst, "Label", label);
      inst.layoutGrow = grow ? 1 : 0;
      return inst;
    }
    for (var vi = 0;vi < ALERT_DIALOG_VARIANTS.length; vi++) {
      var variant = ALERT_DIALOG_VARIANTS[vi];
      var destructive = variant === "Destructive";
      for (var mi = 0;mi < ALERT_DIALOG_MEDIA.length; mi++) {
        var withMedia = ALERT_DIALOG_MEDIA[mi];
        for (var ai = 0;ai < ALERT_DIALOG_ACTIONS.length; ai++) {
          var actions = ALERT_DIALOG_ACTIONS[ai];
          for (var si = 0;si < ALERT_DIALOG_SIZES.length; si++) {
            var size = ALERT_DIALOG_SIZES[si];
            var small = size === "Small";
            var width = ALERT_DIALOG_WIDTHS[size];
            var comp = figma.createComponent();
            comp.name = "Variant=" + variant + ", Media=" + (withMedia ? "True" : "False") + ", Size=" + size + ", Actions=" + actions;
            comp.layoutMode = "VERTICAL";
            comp.resize(width, 1);
            comp.primaryAxisSizingMode = "AUTO";
            comp.counterAxisSizingMode = "FIXED";
            comp.counterAxisAlignItems = "MIN";
            comp.itemSpacing = 24;
            comp.paddingLeft = comp.paddingRight = 24;
            comp.paddingTop = comp.paddingBottom = 24;
            comp.cornerRadius = 32;
            comp.fills = tokenPaint("popover", varMap);
            comp.strokes = fade(solid(tokenHex("foreground", "#0a0a0a")), 0.05);
            comp.strokeWeight = 1;
            comp.strokeAlign = "INSIDE";
            comp.effects = makeShadows(ctx.shadow, 1.4);
            var header;
            if (!small && withMedia) {
              header = makeFrame("Header", "HORIZONTAL", 24);
              header.primaryAxisSizingMode = "FIXED";
              header.counterAxisSizingMode = "AUTO";
              header.layoutAlign = "STRETCH";
              header.counterAxisAlignItems = "MIN";
              header.fills = [];
              var mediaSlot = makeFrame("Media Slot", "VERTICAL", 0);
              mediaSlot.paddingBottom = 8;
              mediaSlot.fills = [];
              mediaSlot.appendChild(mediaCircle(destructive));
              header.appendChild(mediaSlot);
              var textCol = makeFrame("Text", "VERTICAL", 6);
              textCol.primaryAxisSizingMode = "AUTO";
              textCol.counterAxisSizingMode = "FIXED";
              textCol.layoutGrow = 1;
              textCol.fills = [];
              var mediaTitle = makeTokenText("Alert Dialog Title", 18, sansMediumStyle, "popover-foreground", varMap, "Title", sansMediumFamily);
              mediaTitle.textAutoResize = "HEIGHT";
              mediaTitle.layoutAlign = "STRETCH";
              mediaTitle.lineHeight = { unit: "PIXELS", value: 28 };
              textCol.appendChild(mediaTitle);
              var mediaDescription = makeTokenText("Supporting text that explains the consequence.", 14, "Regular", "muted-foreground", varMap, "Description", sansFamily);
              mediaDescription.textAutoResize = "HEIGHT";
              mediaDescription.layoutAlign = "STRETCH";
              mediaDescription.lineHeight = { unit: "PIXELS", value: 20 };
              textCol.appendChild(mediaDescription);
              header.appendChild(textCol);
            } else {
              header = makeFrame("Header", "VERTICAL", 6);
              header.primaryAxisSizingMode = "AUTO";
              header.counterAxisSizingMode = "FIXED";
              header.layoutAlign = "STRETCH";
              header.counterAxisAlignItems = small ? "CENTER" : "MIN";
              header.fills = [];
              if (withMedia) {
                var mediaSlot = makeFrame("Media Slot", "VERTICAL", 0);
                mediaSlot.paddingBottom = 8;
                mediaSlot.fills = [];
                mediaSlot.appendChild(mediaCircle(destructive));
                header.appendChild(mediaSlot);
              }
              var title = makeTokenText("Alert Dialog Title", 18, sansMediumStyle, "popover-foreground", varMap, "Title", sansMediumFamily);
              title.textAutoResize = "HEIGHT";
              title.layoutAlign = "STRETCH";
              title.lineHeight = { unit: "PIXELS", value: 28 };
              if (small)
                title.textAlignHorizontal = "CENTER";
              header.appendChild(title);
              var description = makeTokenText("Supporting text that explains the consequence.", 14, "Regular", "muted-foreground", varMap, "Description", sansFamily);
              description.textAutoResize = "HEIGHT";
              description.layoutAlign = "STRETCH";
              description.lineHeight = { unit: "PIXELS", value: 20 };
              if (small)
                description.textAlignHorizontal = "CENTER";
              header.appendChild(description);
            }
            comp.appendChild(header);
            var footer = makeFrame("Footer", "HORIZONTAL", 8);
            footer.primaryAxisSizingMode = "FIXED";
            footer.counterAxisSizingMode = "AUTO";
            footer.layoutAlign = "STRETCH";
            footer.primaryAxisAlignItems = small ? "MIN" : "MAX";
            footer.counterAxisAlignItems = "CENTER";
            footer.fills = [];
            var withCancel = actions === "Cancel + Confirm";
            if (withCancel) {
              var cancel = button(cancelComp, "Alert Dialog Cancel", "Cancel", small);
              if (cancel)
                footer.appendChild(cancel);
            }
            var confirm = button(destructive ? destructiveComp : confirmComp, "Alert Dialog Confirm", "Continue", small);
            if (confirm)
              footer.appendChild(confirm);
            if (small && !withCancel) {
              var spacer = makeFrame("Spacer", "VERTICAL", 0);
              spacer.fills = [];
              spacer.layoutGrow = 1;
              footer.appendChild(spacer);
            }
            comp.appendChild(footer);
            comps.push(comp);
            metas.push({
              comp,
              col: si,
              row: vi * ALERT_DIALOG_MEDIA.length * ALERT_DIALOG_ACTIONS.length + mi * ALERT_DIALOG_ACTIONS.length + ai
            });
            map[alertDialogKey(variant, withMedia, size, actions)] = comp;
          }
        }
      }
    }
    if (comps.length) {
      var set = figma.combineAsVariants(comps, figma.currentPage);
      set.name = "Alert Dialog";
      set.fills = [];
      set.strokes = [{ type: "SOLID", color: { r: 0.6, g: 0.4, b: 1 } }];
      set.strokeWeight = 2;
      set.dashPattern = [8, 4];
      set.strokeAlign = "INSIDE";
      for (var ck = 0;ck < comps.length; ck++) {
        var meta = metas[ck];
        var compWidth = ALERT_DIALOG_WIDTHS[ALERT_DIALOG_SIZES[meta.col]];
        comps[ck].resize(compWidth, comps[ck].height);
        comps[ck].primaryAxisSizingMode = "AUTO";
        comps[ck].counterAxisSizingMode = "FIXED";
      }
      var pad = 32;
      var gapX = 24;
      var gapY = 24;
      var rows = ALERT_DIALOG_VARIANTS.length * ALERT_DIALOG_MEDIA.length * ALERT_DIALOG_ACTIONS.length;
      var rowHeights = [];
      for (var r = 0;r < rows; r++)
        rowHeights.push(0);
      for (var mi2 = 0;mi2 < metas.length; mi2++) {
        if (metas[mi2].comp.height > rowHeights[metas[mi2].row]) {
          rowHeights[metas[mi2].row] = metas[mi2].comp.height;
        }
      }
      var colX = [pad];
      for (var sci = 1;sci < ALERT_DIALOG_SIZES.length; sci++) {
        colX.push(colX[sci - 1] + ALERT_DIALOG_WIDTHS[ALERT_DIALOG_SIZES[sci - 1]] + gapX);
      }
      var rowY = [];
      var cursorY = pad;
      for (var r2 = 0;r2 < rows; r2++) {
        rowY.push(cursorY);
        cursorY += rowHeights[r2] + gapY;
      }
      for (var m2 = 0;m2 < metas.length; m2++) {
        metas[m2].comp.x = colX[metas[m2].col];
        metas[m2].comp.y = rowY[metas[m2].row];
      }
      var setW = pad * 2 + ALERT_DIALOG_WIDTHS.Default + gapX + ALERT_DIALOG_WIDTHS.Small;
      var setH = cursorY - gapY + pad;
      set.resize(setW, setH);
      var frameAlertDialog = makeSectionFrame("Alert Dialog", "Alert Dialog", "Confirmation dialogs bound to the design tokens");
      frameAlertDialog.appendChild(set);
      ctx.root.appendChild(frameAlertDialog);
    }
    return { comps, map };
  }

  // src/lib/shapes.ts
  function makeBox(name, width, height, paints, radius, strokes) {
    var r = figma.createRectangle();
    r.name = name;
    r.resize(Math.max(width, 0.01), Math.max(height, 0.01));
    r.cornerRadius = radius || 0;
    r.fills = paints;
    if (strokes && strokes.length) {
      r.strokes = strokes;
      r.strokeWeight = 1;
      r.strokeAlign = "INSIDE";
    } else {
      r.strokes = [];
    }
    return r;
  }
  function makeCircle(name, size, paints, strokes) {
    var e = figma.createEllipse();
    e.name = name;
    e.resize(size, size);
    e.fills = paints;
    if (strokes && strokes.length) {
      e.strokes = strokes;
      e.strokeWeight = 1;
      e.strokeAlign = "INSIDE";
    } else {
      e.strokes = [];
    }
    return e;
  }

  // src/importer/docs/scaffold.ts
  function stretchX(frame) {
    if (frame.layoutMode === "HORIZONTAL") {
      frame.primaryAxisSizingMode = "FIXED";
    } else if (frame.layoutMode === "VERTICAL") {
      frame.counterAxisSizingMode = "FIXED";
    }
    frame.layoutAlign = "STRETCH";
    return frame;
  }
  function irohaLogo(kit, size) {
    var varMap = kit.varMap;
    var wrap = makeFrame("Iroha Logo", "NONE");
    wrap.resize(size, size);
    wrap.fills = [];
    wrap.clipsContent = false;
    var s = size * 0.62;
    var offsets = [
      { x: size * 0.02, y: size * 0.02, o: 0.3 },
      { x: size * 0.19, y: size * 0.19, o: 0.6 },
      { x: size * 0.36, y: size * 0.36, o: 1 }
    ];
    for (var li = 0;li < offsets.length; li++) {
      var sq = makeBox("Square " + (li + 1), s, s, tokenPaint("primary", varMap), size * 0.12);
      queueFadedFills(sq, offsets[li].o);
      sq.x = offsets[li].x;
      sq.y = offsets[li].y;
      wrap.appendChild(sq);
    }
    return wrap;
  }
  function docTile(kit, label, preview, size) {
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
    tile.appendChild(makeTokenText(label, 14, "Regular", "foreground", varMap, "Label", sansFamily));
    return tile;
  }
  function docGrid(rows) {
    var grid = makeFrame("Grid", "VERTICAL", 24);
    grid.fills = [];
    stretchX(grid);
    for (var ri = 0;ri < rows.length; ri++)
      grid.appendChild(rows[ri]);
    return grid;
  }
  function docRow(tiles) {
    var row = makeFrame("Row", "HORIZONTAL", 24);
    row.fills = [];
    row.counterAxisAlignItems = "MIN";
    for (var ti = 0;ti < tiles.length; ti++)
      row.appendChild(tiles[ti]);
    return row;
  }
  function docGroup(kit, title, content) {
    var group = makeFrame("Group · " + title, "VERTICAL", 16);
    group.fills = [];
    stretchX(group);
    group.appendChild(makeTokenText(title, 18, kit.sansMediumStyle, "foreground", kit.varMap, "Group Title", kit.sansMediumFamily));
    group.appendChild(content);
    return group;
  }
  function docSection(kit, title, description, content) {
    var section = makeFrame("Section · " + title, "VERTICAL", 32);
    section.fills = [];
    stretchX(section);
    var head = makeFrame("Header", "VERTICAL", 4);
    head.fills = [];
    head.appendChild(makeTokenText(title, 24, kit.sansMediumStyle, "foreground", kit.varMap, "Section Title", kit.sansMediumFamily));
    if (description) {
      head.appendChild(makeTokenText(description, 14, "Regular", "foreground", kit.varMap, "Section Description", kit.sansFamily));
    }
    section.appendChild(head);
    for (var ci = 0;ci < content.length; ci++)
      section.appendChild(content[ci]);
    return section;
  }
  function applyDocLineHeights(root) {
    var lineBySize = {
      "12": 16,
      "14": 20,
      "16": 24,
      "18": 28,
      "24": 32,
      "40": 60
    };
    function walk(node) {
      if (node.type === "INSTANCE")
        return;
      if (node.type === "TEXT") {
        var size = node.fontSize;
        if (typeof size === "number") {
          var line = lineBySize[String(size)];
          if (line)
            node.lineHeight = { unit: "PIXELS", value: line };
        }
        return;
      }
      if ("children" in node) {
        var kids = node.children;
        for (var ki = 0;ki < kids.length; ki++)
          walk(kids[ki]);
      }
    }
    walk(root);
  }
  function docSeparator(kit) {
    var line = figma.createRectangle();
    line.name = "Separator";
    line.fills = tokenPaint("border", kit.varMap);
    line.resize(1120, 1);
    line.layoutAlign = "STRETCH";
    return line;
  }
  function docSpecRow(kit, label, values) {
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
    labelCell.appendChild(makeTokenText(label, 14, "Regular", "foreground", kit.varMap, "Label", kit.sansFamily));
    row.appendChild(labelCell);
    var valueCell = makeFrame("Values", "VERTICAL", 2);
    valueCell.counterAxisSizingMode = "FIXED";
    valueCell.layoutGrow = 1;
    valueCell.fills = [];
    for (var vi = 0;vi < values.length; vi++) {
      valueCell.appendChild(makeTokenText(values[vi], 14, "Regular", "foreground", kit.varMap, "Value", kit.sansFamily));
    }
    row.appendChild(valueCell);
    return row;
  }
  function createDocPage(kit, opts) {
    var varMap = kit.varMap;
    var page = makeFrame(kit.projectName + " · " + opts.breadcrumb + " Documentation", "VERTICAL", 60);
    page.resize(1440, 1);
    page.primaryAxisSizingMode = "AUTO";
    page.counterAxisSizingMode = "FIXED";
    page.counterAxisAlignItems = "MIN";
    page.paddingLeft = page.paddingRight = 160;
    page.paddingTop = page.paddingBottom = 128;
    page.fills = tokenPaint("background", varMap);
    var head = makeFrame("Page Header", "VERTICAL", 32);
    head.fills = [];
    stretchX(head);
    var brand = makeFrame("Brand", "HORIZONTAL", 16);
    brand.counterAxisAlignItems = "CENTER";
    brand.fills = [];
    brand.appendChild(irohaLogo(kit, 64));
    brand.appendChild(makeTokenText(kit.projectName + " Design System", 24, kit.sansMediumStyle, "foreground", varMap, "Project", kit.sansMediumFamily));
    head.appendChild(brand);
    var crumb = makeFrame("Breadcrumb", "HORIZONTAL", 10);
    crumb.counterAxisAlignItems = "CENTER";
    crumb.fills = [];
    crumb.appendChild(makeTokenText(kit.projectName, 14, "Regular", "muted-foreground", varMap, "Root", kit.sansFamily));
    crumb.appendChild(makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14));
    crumb.appendChild(makeTokenText("Components", 14, "Regular", "muted-foreground", varMap, "Section", kit.sansFamily));
    crumb.appendChild(makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14));
    crumb.appendChild(makeTokenText(opts.breadcrumb, 14, "Regular", "foreground", varMap, "Current", kit.sansFamily));
    head.appendChild(crumb);
    page.appendChild(head);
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
    heroText.appendChild(makeTokenText(opts.title, 40, kit.sansMediumStyle, "foreground", varMap, "Title", kit.sansMediumFamily));
    var heroDescription = makeWrappedText(opts.description, 16, "Regular", "foreground", varMap, 500, "Description", kit.sansFamily);
    heroDescription.textAlignHorizontal = "CENTER";
    heroText.appendChild(heroDescription);
    hero.appendChild(heroText);
    page.appendChild(hero);
    return page;
  }

  // src/importer/docs/accordion-docs.ts
  function createAccordionDocsPage(kit) {
    var varMap = kit.varMap;
    var sansFamily = kit.sansFamily;
    var sansMediumFamily = kit.sansMediumFamily;
    var sansMediumStyle = kit.sansMediumStyle;
    if (!kit.accComps.length) {
      var library = buildAccordionSection(kit);
      kit.accComps = library.comps;
      kit.accCompMap = library.map;
    }
    function findAccordionComponent(state, content) {
      var mapped = kit.accCompMap[state + "|" + content];
      if (mapped)
        return mapped;
      for (var i = 0;i < kit.accComps.length; i++) {
        var comp = kit.accComps[i];
        if (comp.name.indexOf("State=" + state) >= 0 && comp.name.indexOf("Content=" + content) >= 0) {
          return comp;
        }
      }
      return null;
    }
    function setInstanceText(instance, name, text) {
      try {
        var node = instance.findOne(function(n) {
          return n.type === "TEXT" && n.name === name;
        });
        if (node)
          node.characters = text;
      } catch (e) {}
    }
    function accordionItem(config) {
      var content = config.content || "Title";
      var comp = findAccordionComponent(config.state, content);
      if (!comp)
        return null;
      var instance = comp.createInstance();
      instance.name = "Accordion · " + config.state + " / " + (content === "Title" ? "Title" : "Title + Description");
      setInstanceText(instance, "Title", config.title);
      if (config.description != null) {
        setInstanceText(instance, "Description", config.description);
      }
      if (config.body != null) {
        setInstanceText(instance, "Content", config.body);
      }
      if (config.disabled)
        instance.opacity = 0.5;
      return instance;
    }
    function accordion(width, items) {
      var box = makeFrame("Accordion", "VERTICAL", 0);
      box.resize(width, 1);
      box.primaryAxisSizingMode = "AUTO";
      box.counterAxisSizingMode = "FIXED";
      box.cornerRadius = 16;
      box.fills = [];
      box.strokes = tokenPaint("border", varMap);
      box.strokeWeight = 1;
      box.strokeAlign = "INSIDE";
      box.clipsContent = true;
      for (var i = 0;i < items.length; i++) {
        var instance = accordionItem(items[i]);
        if (!instance)
          continue;
        box.appendChild(instance);
        try {
          instance.layoutAlign = "STRETCH";
        } catch (e) {}
        if (i === items.length - 1) {
          try {
            instance.strokes = [];
          } catch (e) {}
        }
      }
      return box;
    }
    function docExample() {
      var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
      stretchX(card);
      card.primaryAxisAlignItems = "CENTER";
      card.counterAxisAlignItems = "CENTER";
      card.cornerRadius = 32;
      card.fills = tokenPaint("secondary", varMap);
      card.clipsContent = true;
      var stack = makeFrame("Example Content", "VERTICAL", 24);
      stack.resize(512, 1);
      stack.primaryAxisSizingMode = "AUTO";
      stack.counterAxisSizingMode = "FIXED";
      stack.counterAxisAlignItems = "CENTER";
      stack.fills = [];
      card.appendChild(stack);
      var heading = makeFrame("Heading", "VERTICAL", 4);
      stretchX(heading);
      heading.counterAxisAlignItems = "CENTER";
      heading.fills = [];
      var title = makeTokenText("Frequently asked", 24, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily);
      title.textAlignHorizontal = "CENTER";
      heading.appendChild(title);
      var description = makeTokenText("Everything you need to know about the product.", 14, "Regular", "foreground", varMap, "Description", sansFamily);
      description.textAlignHorizontal = "CENTER";
      heading.appendChild(description);
      stack.appendChild(heading);
      stack.appendChild(accordion(512, [
        {
          state: "Expanded",
          content: "Title",
          title: "How do I get started?",
          body: "Create an account, pick a template, and publish your first project in minutes."
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Can I change plans later?"
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Do you offer support?"
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Is there a free trial?"
        }
      ]));
      return card;
    }
    function buildAccordionDocsPage() {
      var page = createDocPage(kit, {
        breadcrumb: "Accordion",
        title: "Accordions",
        description: "An accordion stacks sections of content and reveals one at a time.",
        preview: accordion(144, [
          {
            state: "Collapsed",
            content: "Title",
            title: "Is it accessible?"
          },
          {
            state: "Collapsed",
            content: "Title",
            title: "Is it styled?"
          }
        ])
      });
      page.appendChild(docSeparator(kit));
      var tileSmall = 357.33;
      var tileInnerSmall = tileSmall - 48;
      var types = docGrid([
        docRow([
          docTile(kit, "Single", accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "First item",
              body: "Only one opens."
            },
            {
              state: "Collapsed",
              content: "Title",
              title: "Second item"
            }
          ]), tileSmall),
          docTile(kit, "Multiple", accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "First item",
              body: "Stays open."
            },
            {
              state: "Expanded",
              content: "Title",
              title: "Second item",
              body: "Also stays open."
            }
          ]), tileSmall)
        ])
      ]);
      var contents = docGrid([
        docRow([
          docTile(kit, "Title only", accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "Question",
              body: "Answer content."
            }
          ]), tileSmall),
          docTile(kit, "Title + description", accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title + Description",
              title: "Question",
              description: "Short supporting text.",
              body: "Answer content."
            }
          ]), tileSmall)
        ])
      ]);
      var statesHead = makeFrame("States", "VERTICAL", 16);
      statesHead.fills = [];
      statesHead.appendChild(makeTokenText("States", 14, sansMediumStyle, "foreground", varMap, "States", sansMediumFamily));
      statesHead.appendChild(docGrid([
        docRow([
          docTile(kit, "Collapsed", accordion(tileInnerSmall, [
            {
              state: "Collapsed",
              content: "Title",
              title: "Question"
            }
          ]), tileSmall),
          docTile(kit, "Expanded", accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "Question",
              body: "Answer content."
            }
          ]), tileSmall),
          docTile(kit, "Disabled", accordion(tileInnerSmall, [
            {
              state: "Collapsed",
              content: "Title",
              title: "Question",
              disabled: true
            }
          ]), tileSmall)
        ])
      ]));
      var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
      overviewGroups.fills = [];
      stretchX(overviewGroups);
      overviewGroups.appendChild(docGroup(kit, "Types", types));
      overviewGroups.appendChild(docGroup(kit, "Content", contents));
      overviewGroups.appendChild(docGroup(kit, "Interactions", statesHead));
      page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));
      page.appendChild(docSeparator(kit));
      page.appendChild(docSection(kit, "Example", null, [docExample()]));
      page.appendChild(docSeparator(kit));
      var specs = makeFrame("Specs", "VERTICAL", 0);
      stretchX(specs);
      specs.fills = [];
      specs.appendChild(docSeparator(kit));
      var specRows = [
        { label: "Types", values: ["Single", "Multiple"] },
        { label: "Content", values: ["Title only", "Title + Description"] },
        { label: "State", values: ["Collapsed", "Expanded", "Disabled"] },
        { label: "Icon", values: ["Chevron down", "Chevron up"] },
        {
          label: "Container",
          values: ["Bordered", "Rounded", "Divided rows"]
        }
      ];
      for (var sri = 0;sri < specRows.length; sri++) {
        specs.appendChild(docSpecRow(kit, specRows[sri].label, specRows[sri].values));
        specs.appendChild(docSeparator(kit));
      }
      page.appendChild(docSection(kit, "Specs", null, [specs]));
      applyDocLineHeights(page);
      return page;
    }
    return buildAccordionDocsPage();
  }

  // src/importer/docs/alert-docs.ts
  var ICON_LAYERS = {
    info: "Icon / Info",
    circle: "Icon / Circle Alert",
    triangle: "Icon / Triangle Alert"
  };
  function createAlertDocsPage(kit) {
    var varMap = kit.varMap;
    if (!kit.altComps.length) {
      var library = buildAlertSection(kit);
      kit.altComps = library.comps;
      kit.altCompMap = library.map;
    }
    function findAlertComponent(variant, icon, content, action) {
      var mapped = kit.altCompMap[alertComponentKey(variant, icon, content, action)];
      if (mapped)
        return mapped;
      for (var i = 0;i < kit.altComps.length; i++) {
        var comp = kit.altComps[i];
        if (comp.name.indexOf("Variant=" + variant) >= 0 && comp.name.indexOf("Icon=" + (icon ? "True" : "False")) >= 0 && comp.name.indexOf("Content=" + content) >= 0 && comp.name.indexOf("Action=" + (action ? "Button" : "None")) >= 0) {
          return comp;
        }
      }
      return null;
    }
    function setInstanceText(instance, name, text) {
      try {
        var node = instance.findOne(function(n) {
          return n.type === "TEXT" && n.name === name;
        });
        if (node)
          node.characters = text;
      } catch (e) {}
    }
    function setInstanceGlyph(instance, glyph) {
      if (glyph === false)
        return;
      var target = ICON_LAYERS[glyph];
      for (var key in ICON_LAYERS) {
        var layerName = ICON_LAYERS[key];
        try {
          var node = instance.findOne(function(n) {
            return n.name === layerName;
          });
          if (node)
            node.visible = layerName === target;
        } catch (e) {}
      }
    }
    function alert(width, config) {
      var variant = config.variant || "Default";
      var glyph = config.glyph === undefined ? "info" : config.glyph;
      var withIcon = glyph !== false;
      var hasDescription = config.description != null;
      var content = hasDescription ? "Title + Description" : "Title";
      var withAction = Boolean(config.action);
      var wrap = makeFrame("Alert Wrap", "VERTICAL", 0);
      wrap.resize(width, 1);
      wrap.primaryAxisSizingMode = "AUTO";
      wrap.counterAxisSizingMode = "FIXED";
      wrap.fills = [];
      var comp = findAlertComponent(variant, withIcon, content, withAction);
      if (!comp)
        return wrap;
      var instance = comp.createInstance();
      instance.name = "Alert · " + variant + " / " + (withIcon ? "Icon" : "No icon") + " / " + (hasDescription ? "Title + Description" : "Title") + (withAction ? " / Action" : "");
      try {
        instance.layoutAlign = "STRETCH";
      } catch (e) {}
      setInstanceText(instance, "Title", config.title);
      if (hasDescription && config.description != null) {
        setInstanceText(instance, "Description", config.description);
      }
      if (withAction) {
        setInstanceText(instance, "Label", config.actionLabel || "Update");
      }
      setInstanceGlyph(instance, glyph);
      wrap.appendChild(instance);
      return wrap;
    }
    function docExample() {
      var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
      stretchX(card);
      card.primaryAxisAlignItems = "CENTER";
      card.counterAxisAlignItems = "CENTER";
      card.cornerRadius = 32;
      card.fills = tokenPaint("secondary", varMap);
      card.clipsContent = true;
      var stack = makeFrame("Example Content", "VERTICAL", 16);
      stack.resize(512, 1);
      stack.primaryAxisSizingMode = "AUTO";
      stack.counterAxisSizingMode = "FIXED";
      stack.fills = [];
      card.appendChild(stack);
      stack.appendChild(alert(512, {
        glyph: "info",
        title: "Scheduled maintenance",
        description: "Iroha will be read-only on Saturday from 02:00 to 04:00 UTC."
      }));
      stack.appendChild(alert(512, {
        variant: "Destructive",
        glyph: "circle",
        title: "Payment failed",
        description: "We could not charge your card ending in 4242.",
        action: true,
        actionLabel: "Retry"
      }));
      stack.appendChild(alert(512, {
        glyph: "triangle",
        title: "Storage almost full",
        description: "You have used 92% of your plan's storage."
      }));
      return card;
    }
    function buildAlertDocsPage() {
      var page = createDocPage(kit, {
        breadcrumb: "Alert",
        title: "Alerts",
        description: "An alert highlights a message that needs the user's attention.",
        preview: alert(144, {
          glyph: "info",
          title: "Heads up!",
          description: "You can add components here."
        })
      });
      page.appendChild(docSeparator(kit));
      var tileSmall = 357.33;
      var tileInnerSmall = tileSmall - 48;
      var variants = docGrid([
        docRow([
          docTile(kit, "Default", alert(tileInnerSmall, {
            glyph: "info",
            title: "Information",
            description: "Something worth knowing."
          }), tileSmall),
          docTile(kit, "Destructive", alert(tileInnerSmall, {
            variant: "Destructive",
            glyph: "circle",
            title: "Something went wrong",
            description: "Your changes could not be saved."
          }), tileSmall)
        ])
      ]);
      var contents = docGrid([
        docRow([
          docTile(kit, "Title only", alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon"
          }), tileSmall),
          docTile(kit, "Title + description", alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon",
            description: "Upgrade to keep your projects active."
          }), tileSmall),
          docTile(kit, "Without icon", alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon",
            description: "Upgrade to keep your projects active."
          }), tileSmall)
        ])
      ]);
      var composition = docGrid([
        docRow([
          docTile(kit, "With icon", alert(tileInnerSmall, {
            glyph: "triangle",
            title: "Unsaved changes",
            description: "Leaving now will discard them."
          }), tileSmall),
          docTile(kit, "With action", alert(tileInnerSmall, {
            glyph: "info",
            title: "Update available",
            description: "A new version is ready to install.",
            action: true,
            actionLabel: "Update"
          }), tileSmall)
        ])
      ]);
      var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
      overviewGroups.fills = [];
      stretchX(overviewGroups);
      overviewGroups.appendChild(docGroup(kit, "Variants", variants));
      overviewGroups.appendChild(docGroup(kit, "Content", contents));
      overviewGroups.appendChild(docGroup(kit, "Composition", composition));
      page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));
      page.appendChild(docSeparator(kit));
      page.appendChild(docSection(kit, "Example", null, [docExample()]));
      page.appendChild(docSeparator(kit));
      var specs = makeFrame("Specs", "VERTICAL", 0);
      stretchX(specs);
      specs.fills = [];
      specs.appendChild(docSeparator(kit));
      var specRows = [
        { label: "Variants", values: ["Default", "Destructive"] },
        { label: "Content", values: ["Title", "Title + Description"] },
        { label: "Icon", values: ["True", "False"] },
        { label: "Action", values: ["None", "Button action"] },
        { label: "State", values: ["Static (non-dismissible)"] }
      ];
      for (var sri = 0;sri < specRows.length; sri++) {
        specs.appendChild(docSpecRow(kit, specRows[sri].label, specRows[sri].values));
        specs.appendChild(docSeparator(kit));
      }
      page.appendChild(docSection(kit, "Specs", null, [specs]));
      applyDocLineHeights(page);
      return page;
    }
    return buildAlertDocsPage();
  }

  // src/importer/docs/button-elements.ts
  function createButtonElements(kit) {
    var varMap = kit.varMap;
    var radiusPx = kit.radiusPx;
    var btnComps = kit.btnComps;
    var btnCompMap = kit.btnCompMap;
    function findButtonComponent(variant, size) {
      var mapped = btnCompMap[variant + "|" + size];
      if (mapped)
        return mapped;
      for (var bi = 0;bi < btnComps.length; bi++) {
        var comp = btnComps[bi];
        if (comp.name.indexOf("Variant=" + variant + ",") === 0 && comp.name.indexOf("Size=" + size) >= 0) {
          return comp;
        }
      }
      return null;
    }
    function setInstanceLabel(instance, text) {
      try {
        var label = instance.findOne(function(n) {
          return n.type === "TEXT";
        });
        if (label)
          label.characters = text;
      } catch (e) {}
    }
    function buttonMetric(size) {
      for (var si = 0;si < BUTTON_SIZES.length; si++) {
        if (BUTTON_SIZES[si].name === size)
          return BUTTON_SIZES[si];
      }
      return BUTTON_SIZES[1];
    }
    function buttonInstance(variant, size, label) {
      var comp = findButtonComponent(variant, size);
      if (!comp)
        return null;
      var instance = comp.createInstance();
      instance.name = "Button · " + variant + " / " + size;
      if (label != null)
        setInstanceLabel(instance, label);
      return instance;
    }
    function buttonPreview(variant, size, options) {
      var opts = options || {};
      var instance = buttonInstance(variant, size, opts.iconOnly ? "" : opts.label != null ? opts.label : "Button");
      if (!instance) {
        var fallback = makeFrame("Button", "HORIZONTAL", 0, 16, 8);
        fallback.cornerRadius = Math.max(Math.round(radiusPx - 2), 0);
        fallback.fills = tokenPaint("primary", varMap);
        fallback.appendChild(makeTokenText("Button", 14, "Regular", "primary-foreground", varMap, undefined, kit.sansFamily));
        return fallback;
      }
      if (opts.hover) {
        setFadedFills(instance, tokenPaint("primary", varMap), 0.8);
      }
      if (opts.disabled)
        instance.opacity = 0.5;
      if (opts.iconOnly) {
        try {
          instance.primaryAxisSizingMode = "FIXED";
          instance.resize(36, Math.max(instance.height, 36));
        } catch (e) {}
      }
      if (!opts.leftIcon && !opts.rightIcon && !opts.iconOnly)
        return instance;
      var metric = buttonMetric(size);
      var reserve = metric.px + 16 + metric.gap;
      var reserveApplied = false;
      try {
        if (opts.leftIcon)
          instance.paddingLeft = reserve;
        if (opts.rightIcon)
          instance.paddingRight = reserve;
        reserveApplied = (!opts.leftIcon || Math.abs(instance.paddingLeft - reserve) < 0.5) && (!opts.rightIcon || Math.abs(instance.paddingRight - reserve) < 0.5);
      } catch (e) {}
      if (!reserveApplied) {
        var spacer = "      ";
        var baseLabel = opts.label != null ? opts.label : "Button";
        setInstanceLabel(instance, opts.leftIcon ? spacer + baseLabel : baseLabel + spacer);
      }
      var wrap = makeFrame("Button with icon", "NONE");
      wrap.resize(instance.width, instance.height);
      wrap.fills = [];
      instance.x = 0;
      instance.y = 0;
      wrap.appendChild(instance);
      var iconName = opts.icon || (opts.leftIcon || opts.iconOnly ? "plus" : "arrow-right");
      var iconColor = tokenHex(variant === "Default" ? "primary-foreground" : variant === "Destructive" ? "destructive-foreground" : variant === "Link" ? "primary" : "foreground", "#FFFFFF");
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
    return {
      findButtonComponent,
      setInstanceLabel,
      buttonMetric,
      buttonInstance,
      buttonPreview
    };
  }

  // src/importer/docs/alert-dialog-docs.ts
  function createAlertDialogDocsPage(kit) {
    var varMap = kit.varMap;
    var sansFamily = kit.sansFamily;
    var sansMediumFamily = kit.sansMediumFamily;
    var sansMediumStyle = kit.sansMediumStyle;
    var btns = createButtonElements(kit);
    function trigger(variant, label, icon) {
      return btns.buttonPreview(variant, "Default", {
        label,
        leftIcon: Boolean(icon),
        icon
      });
    }
    function openPanel(width, config) {
      var panel = makeFrame("Doc Dialog Panel", "VERTICAL", 16, 16);
      panel.resize(width, 1);
      panel.primaryAxisSizingMode = "AUTO";
      panel.counterAxisSizingMode = "FIXED";
      panel.cornerRadius = 24;
      panel.fills = tokenPaint("popover", varMap);
      panel.strokes = fade(solid(tokenHex("foreground", "#0a0a0a")), 0.05);
      panel.strokeWeight = 1;
      panel.strokeAlign = "INSIDE";
      panel.effects = makeShadows(kit.shadow, 1.4);
      var header = makeFrame("Header", "VERTICAL", config.destructive ? 8 : 6);
      stretchX(header);
      header.counterAxisAlignItems = "CENTER";
      header.fills = [];
      if (config.destructive) {
        var media = makeFrame("Media", "HORIZONTAL", 0);
        media.resize(40, 40);
        media.primaryAxisSizingMode = "FIXED";
        media.counterAxisSizingMode = "FIXED";
        media.primaryAxisAlignItems = "CENTER";
        media.counterAxisAlignItems = "CENTER";
        media.cornerRadius = 20;
        media.fills = tintPaint("destructive", 0.1, "#e7000b", "popover");
        media.appendChild(makeIcon("trash-2", tokenHex("destructive", "#e7000b"), 20));
        header.appendChild(media);
      }
      var title = makeTokenText(config.title, 16, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily);
      title.textAutoResize = "HEIGHT";
      title.textAlignHorizontal = "CENTER";
      title.layoutAlign = "STRETCH";
      header.appendChild(title);
      var description = makeTokenText(config.description, 14, "Regular", "popover-foreground", varMap, "Description", sansFamily);
      description.textAutoResize = "HEIGHT";
      description.textAlignHorizontal = "CENTER";
      description.layoutAlign = "STRETCH";
      header.appendChild(description);
      panel.appendChild(header);
      var footer = makeFrame("Footer", "HORIZONTAL", 8);
      stretchX(footer);
      footer.primaryAxisAlignItems = "MAX";
      footer.counterAxisAlignItems = "CENTER";
      footer.fills = [];
      var cancel = btns.buttonInstance("Outline", "Sm", config.cancelLabel);
      if (cancel)
        footer.appendChild(cancel);
      var confirm = btns.buttonInstance(config.destructive ? "Destructive" : "Default", "Sm", config.confirmLabel);
      if (confirm)
        footer.appendChild(confirm);
      panel.appendChild(footer);
      return panel;
    }
    function docExample() {
      var card = makeFrame("Example", "HORIZONTAL", 0, 48, 48);
      stretchX(card);
      card.primaryAxisAlignItems = "CENTER";
      card.counterAxisAlignItems = "CENTER";
      card.cornerRadius = 32;
      card.fills = tokenPaint("secondary", varMap);
      card.clipsContent = true;
      var surface = makeFrame("Danger Zone", "VERTICAL", 0);
      surface.resize(512, 1);
      surface.primaryAxisSizingMode = "AUTO";
      surface.counterAxisSizingMode = "FIXED";
      surface.paddingLeft = surface.paddingRight = 24;
      surface.paddingTop = surface.paddingBottom = 24;
      surface.cornerRadius = 24;
      surface.fills = tokenPaint("background", varMap);
      surface.effects = makeShadows(kit.shadow, 1.4);
      card.appendChild(surface);
      var head = makeFrame("Header", "VERTICAL", 4);
      stretchX(head);
      head.fills = [];
      head.appendChild(makeTokenText("Danger zone", 16, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily));
      head.appendChild(makeTokenText("Irreversible actions live here.", 14, "Regular", "foreground", varMap, "Description", sansFamily));
      surface.appendChild(head);
      var sepWrap = makeFrame("Separator Wrap", "VERTICAL", 0);
      stretchX(sepWrap);
      sepWrap.paddingTop = sepWrap.paddingBottom = 20;
      sepWrap.fills = [];
      var sep = figma.createRectangle();
      sep.name = "Separator";
      sep.resize(100, 1);
      sep.layoutAlign = "STRETCH";
      sep.fills = tokenPaint("border", varMap);
      sepWrap.appendChild(sep);
      surface.appendChild(sepWrap);
      var row = makeFrame("Row", "HORIZONTAL", 16);
      stretchX(row);
      row.counterAxisAlignItems = "CENTER";
      row.fills = [];
      var copy = makeFrame("Copy", "VERTICAL", 4);
      copy.primaryAxisSizingMode = "AUTO";
      copy.counterAxisSizingMode = "FIXED";
      copy.layoutGrow = 1;
      copy.fills = [];
      var rowTitle = makeTokenText("Delete workspace", 14, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily);
      rowTitle.textAutoResize = "HEIGHT";
      rowTitle.layoutAlign = "STRETCH";
      copy.appendChild(rowTitle);
      var rowDescription = makeTokenText("Remove the workspace and every project inside it.", 14, "Regular", "foreground", varMap, "Description", sansFamily);
      rowDescription.textAutoResize = "HEIGHT";
      rowDescription.layoutAlign = "STRETCH";
      copy.appendChild(rowDescription);
      row.appendChild(copy);
      var deleteButton = btns.buttonInstance("Destructive", "Sm", "Delete");
      if (deleteButton) {
        deleteButton.name = "Delete Workspace";
        row.appendChild(deleteButton);
      }
      surface.appendChild(row);
      return card;
    }
    function buildAlertDialogDocsPage() {
      var page = createDocPage(kit, {
        breadcrumb: "Alert Dialog",
        title: "Alert Dialogs",
        description: "An alert dialog interrupts the user to confirm a critical action.",
        preview: trigger("Default", "Delete")
      });
      page.appendChild(docSeparator(kit));
      var tileSmall = 357.33;
      var tileInnerSmall = tileSmall - 48;
      var types = docGrid([
        docRow([
          docTile(kit, "Default", trigger("Outline", "Show alert"), tileSmall),
          docTile(kit, "Destructive", trigger("Destructive", "Delete", "trash-2"), tileSmall)
        ])
      ]);
      var composition = docGrid([
        docRow([
          docTile(kit, "With media", trigger("Outline", "With media"), tileSmall),
          docTile(kit, "Text only", trigger("Outline", "Text only"), tileSmall),
          docTile(kit, "Compact size", trigger("Outline", "Compact"), tileSmall)
        ])
      ]);
      var openStates = docGrid([
        docRow([
          docTile(kit, "Open", openPanel(tileInnerSmall, {
            title: "Save changes?",
            description: "Your edits will be visible to everyone.",
            cancelLabel: "Cancel",
            confirmLabel: "Save"
          }), tileSmall),
          docTile(kit, "Open destructive", openPanel(tileInnerSmall, {
            destructive: true,
            title: "Delete project?",
            description: "This permanently removes the project.",
            cancelLabel: "Cancel",
            confirmLabel: "Delete"
          }), tileSmall)
        ])
      ]);
      var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
      overviewGroups.fills = [];
      stretchX(overviewGroups);
      overviewGroups.appendChild(docGroup(kit, "Types", types));
      overviewGroups.appendChild(docGroup(kit, "Composition", composition));
      overviewGroups.appendChild(docGroup(kit, "Open state", openStates));
      page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));
      page.appendChild(docSeparator(kit));
      page.appendChild(docSection(kit, "Example", null, [docExample()]));
      page.appendChild(docSeparator(kit));
      var specs = makeFrame("Specs", "VERTICAL", 0);
      stretchX(specs);
      specs.fills = [];
      specs.appendChild(docSeparator(kit));
      var specRows = [
        { label: "Types", values: ["Default", "Destructive"] },
        {
          label: "Anatomy",
          values: [
            "Overlay",
            "Content",
            "Header",
            "Title",
            "Description",
            "Footer"
          ]
        },
        { label: "Actions", values: ["Cancel + Confirm", "Confirm only"] },
        { label: "Media", values: ["True", "False"] },
        { label: "Size", values: ["Default", "Small"] },
        { label: "State", values: ["Closed", "Open"] }
      ];
      for (var sri = 0;sri < specRows.length; sri++) {
        specs.appendChild(docSpecRow(kit, specRows[sri].label, specRows[sri].values));
        specs.appendChild(docSeparator(kit));
      }
      page.appendChild(docSection(kit, "Specs", null, [specs]));
      applyDocLineHeights(page);
      return page;
    }
    return buildAlertDialogDocsPage();
  }

  // src/importer/docs/button-docs.ts
  function createButtonDocsPage(kit) {
    var varMap = kit.varMap;
    var sansFamily = kit.sansFamily;
    var sansMediumFamily = kit.sansMediumFamily;
    var sansMediumStyle = kit.sansMediumStyle;
    var shadow = kit.shadow;
    var btns = createButtonElements(kit);
    function docExampleCard() {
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
      status.appendChild(makeTokenText("9:41", 12, "Regular", "foreground", varMap, "Time", sansFamily));
      status.appendChild(makeTokenText("•••", 12, "Regular", "foreground", varMap, "Menu", sansFamily));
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
      intro.appendChild(makeTokenText("Title", 24, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily));
      intro.appendChild(makeWrappedText("A short description of what happens next.", 14, "Regular", "foreground", varMap, 270, "Description", sansFamily));
      inner.appendChild(intro);
      var glyph = makeFrame("Icon", "HORIZONTAL", 0);
      glyph.resize(80, 80);
      glyph.primaryAxisSizingMode = "FIXED";
      glyph.counterAxisSizingMode = "FIXED";
      glyph.primaryAxisAlignItems = "CENTER";
      glyph.counterAxisAlignItems = "CENTER";
      glyph.cornerRadius = 16;
      glyph.fills = tokenPaint("background", varMap);
      glyph.appendChild(makeTokenText("✦", 24, "Regular", "foreground", varMap, "Glyph", sansFamily));
      inner.appendChild(glyph);
      var ready = makeFrame("Ready", "VERTICAL", 4);
      stretchX(ready);
      ready.counterAxisAlignItems = "CENTER";
      ready.fills = [];
      ready.appendChild(makeTokenText("You're ready to go", 16, sansMediumStyle, "foreground", varMap, "Ready Title", sansMediumFamily));
      ready.appendChild(makeTokenText("Tap the button below to continue.", 12, "Regular", "muted-foreground", varMap, "Ready Description", sansFamily));
      inner.appendChild(ready);
      var cta = btns.buttonInstance("Default", "Default", "Get started");
      if (cta) {
        try {
          cta.primaryAxisSizingMode = "FIXED";
          cta.resize(312, cta.height);
        } catch (e) {}
        inner.appendChild(cta);
      }
      return card;
    }
    function buildButtonDocsPage() {
      var page = createDocPage(kit, {
        breadcrumb: "Button",
        title: "Buttons",
        description: "A button is an interactive element that triggers an action.",
        preview: btns.buttonPreview("Default", "Default", {
          label: "Button"
        })
      });
      page.appendChild(docSeparator(kit));
      var tileSmall = 357.33;
      var tileTiny = 262;
      var sizes = docGrid([
        docRow([
          docTile(kit, "Large", btns.buttonPreview("Default", "Lg"), tileSmall),
          docTile(kit, "Medium", btns.buttonPreview("Default", "Default"), tileSmall),
          docTile(kit, "Small", btns.buttonPreview("Default", "Sm"), tileSmall)
        ])
      ]);
      var types = docGrid([
        docRow([
          docTile(kit, "Primary", btns.buttonPreview("Default", "Default"), tileSmall),
          docTile(kit, "Secondary", btns.buttonPreview("Secondary", "Default"), tileSmall),
          docTile(kit, "Outline", btns.buttonPreview("Outline", "Default"), tileSmall)
        ]),
        docRow([
          docTile(kit, "Ghost", btns.buttonPreview("Ghost", "Default"), tileSmall),
          docTile(kit, "Destructive", btns.buttonPreview("Destructive", "Default"), tileSmall),
          docTile(kit, "Link", btns.buttonPreview("Link", "Default"), tileSmall)
        ])
      ]);
      var labels = docGrid([
        docRow([
          docTile(kit, "Text", btns.buttonPreview("Default", "Default"), tileTiny),
          docTile(kit, "Left icon + text", btns.buttonPreview("Default", "Default", { leftIcon: true }), tileTiny),
          docTile(kit, "Right icon + text", btns.buttonPreview("Default", "Default", { rightIcon: true }), tileTiny),
          docTile(kit, "Icon", btns.buttonPreview("Default", "Default", { iconOnly: true }), tileTiny)
        ])
      ]);
      var statesHead = makeFrame("States", "VERTICAL", 16);
      statesHead.fills = [];
      statesHead.appendChild(makeTokenText("States", 14, sansMediumStyle, "foreground", varMap, "States", sansMediumFamily));
      statesHead.appendChild(docGrid([
        docRow([
          docTile(kit, "Active", btns.buttonPreview("Default", "Default"), tileSmall),
          docTile(kit, "Hover", btns.buttonPreview("Default", "Default", { hover: true }), tileSmall),
          docTile(kit, "Disabled", btns.buttonPreview("Default", "Default", { disabled: true }), tileSmall)
        ])
      ]));
      var overviewGroups = makeFrame("Groups", "VERTICAL", 48);
      overviewGroups.fills = [];
      stretchX(overviewGroups);
      overviewGroups.appendChild(docGroup(kit, "Sizes", sizes));
      overviewGroups.appendChild(docGroup(kit, "Types", types));
      overviewGroups.appendChild(docGroup(kit, "Label Types", labels));
      overviewGroups.appendChild(docGroup(kit, "Interactions", statesHead));
      page.appendChild(docSection(kit, "Overview", null, [overviewGroups]));
      page.appendChild(docSeparator(kit));
      page.appendChild(docSection(kit, "Example", null, [docExampleCard()]));
      var surfacePrimary = makeFrame("Surface · Primary", "HORIZONTAL", 0);
      surfacePrimary.resize(tileSmall, tileSmall);
      surfacePrimary.primaryAxisSizingMode = "FIXED";
      surfacePrimary.counterAxisSizingMode = "FIXED";
      surfacePrimary.primaryAxisAlignItems = "CENTER";
      surfacePrimary.counterAxisAlignItems = "CENTER";
      surfacePrimary.cornerRadius = 24;
      surfacePrimary.fills = tokenPaint("primary", varMap);
      surfacePrimary.appendChild(btns.buttonPreview("Secondary", "Default"));
      var surfaceSecondary = makeFrame("Surface · Secondary", "HORIZONTAL", 0);
      surfaceSecondary.resize(tileSmall, tileSmall);
      surfaceSecondary.primaryAxisSizingMode = "FIXED";
      surfaceSecondary.counterAxisSizingMode = "FIXED";
      surfaceSecondary.primaryAxisAlignItems = "CENTER";
      surfaceSecondary.counterAxisAlignItems = "CENTER";
      surfaceSecondary.cornerRadius = 24;
      surfaceSecondary.fills = tokenPaint("secondary", varMap);
      surfaceSecondary.appendChild(btns.buttonPreview("Default", "Default"));
      var surfaceMuted = makeFrame("Surface · Muted", "HORIZONTAL", 0);
      surfaceMuted.resize(tileSmall, tileSmall);
      surfaceMuted.primaryAxisSizingMode = "FIXED";
      surfaceMuted.counterAxisSizingMode = "FIXED";
      surfaceMuted.primaryAxisAlignItems = "CENTER";
      surfaceMuted.counterAxisAlignItems = "CENTER";
      surfaceMuted.cornerRadius = 24;
      surfaceMuted.fills = tokenPaint("muted", varMap);
      surfaceMuted.appendChild(btns.buttonPreview("Outline", "Default"));
      var surfaces = makeFrame("Surfaces", "HORIZONTAL", 24);
      surfaces.fills = [];
      stretchX(surfaces);
      surfaces.appendChild(surfacePrimary);
      surfaces.appendChild(surfaceSecondary);
      surfaces.appendChild(surfaceMuted);
      page.appendChild(docSection(kit, "On surfaces", "The same button adapts to the surface it sits on.", [surfaces]));
      page.appendChild(docSeparator(kit));
      var specs = makeFrame("Specs", "VERTICAL", 0);
      stretchX(specs);
      specs.fills = [];
      specs.appendChild(docSeparator(kit));
      var specRows = [
        { label: "Sizes", values: ["Large", "Medium", "Small", "Icon"] },
        {
          label: "Variants",
          values: [
            "Primary",
            "Secondary",
            "Outline",
            "Ghost",
            "Destructive",
            "Link"
          ]
        },
        { label: "State", values: ["Rest", "Hover", "Disabled"] },
        {
          label: "Label Type",
          values: ["Text", "Left icon + Text", "Right icon + Text", "Icon"]
        },
        { label: "Text Value", values: ["Button (default text)"] },
        { label: "Icon", values: ["True", "False"] }
      ];
      for (var sri = 0;sri < specRows.length; sri++) {
        specs.appendChild(docSpecRow(kit, specRows[sri].label, specRows[sri].values));
        specs.appendChild(docSeparator(kit));
      }
      page.appendChild(docSection(kit, "Specs", null, [specs]));
      applyDocLineHeights(page);
      return page;
    }
    return buildButtonDocsPage();
  }

  // src/importer/docs/button-group-docs.ts
  var SEGMENT_RADIUS = 32;
  function visibleNode(node) {
    if (node.type === "FRAME" && node.name === "Button with icon" && "children" in node) {
      for (var i = 0;i < node.children.length; i++) {
        var child = node.children[i];
        if (child.type === "INSTANCE")
          return child;
      }
    }
    return node;
  }
  function applySegment(node, first, last, vertical) {
    var target = visibleNode(node);
    var shape = target;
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
      try {
        target.cornerRadius = first || last ? SEGMENT_RADIUS : 0;
      } catch (e2) {}
    }
    if (first)
      return;
    if (!("strokes" in target) || !target.strokes.length)
      return;
    var strokes = target;
    try {
      if (vertical) {
        strokes.strokeTopWeight = 0;
      } else {
        strokes.strokeLeftWeight = 0;
      }
    } catch (e) {}
  }
  function groupText(kit, label) {
    var box = makeFrame("Button Group Text", "HORIZONTAL", 0);
    box.primaryAxisAlignItems = "CENTER";
    box.counterAxisAlignItems = "CENTER";
    box.paddingLeft = box.paddingRight = 10;
    box.minHeight = 36;
    box.fills = tokenPaint("muted", kit.varMap);
    box.strokes = tokenPaint("border", kit.varMap);
    box.strokeWeight = 1;
    box.strokeAlign = "INSIDE";
    box.appendChild(makeTokenText(label, 14, "Regular", "foreground", kit.varMap, "Label", kit.sansFamily));
    return box;
  }
  function groupSeparator(kit) {
    var line = figma.createRectangle();
    line.name = "Button Group Separator";
    line.resize(1, 36);
    line.fills = tokenPaint("input", kit.varMap);
    return line;
  }
  function buttonGroup(kit, btns, orientation, items) {
    var vertical = orientation === "vertical";
    var group = makeFrame("Button Group", vertical ? "VERTICAL" : "HORIZONTAL", 0);
    group.primaryAxisSizingMode = "AUTO";
    group.counterAxisSizingMode = "AUTO";
    group.primaryAxisAlignItems = "MIN";
    group.counterAxisAlignItems = "CENTER";
    group.fills = [];
    var nodes = [];
    for (var i = 0;i < items.length; i++) {
      var item = items[i];
      if (item.kind === "button") {
        nodes.push(btns.buttonPreview(item.variant || "Default", item.size || "Default", item.options || {}));
      } else if (item.kind === "text") {
        nodes.push(groupText(kit, item.label));
      } else {
        nodes.push(groupSeparator(kit));
      }
    }
    for (var ni = 0;ni < nodes.length; ni++) {
      applySegment(nodes[ni], ni === 0, ni === nodes.length - 1, vertical);
      group.appendChild(nodes[ni]);
    }
    return group;
  }
  function createButtonGroupDocsPage(kit) {
    var varMap = kit.varMap;
    var sansFamily = kit.sansFamily;
    var sansMediumFamily = kit.sansMediumFamily;
    var sansMediumStyle = kit.sansMediumStyle;
    var shadow = kit.shadow;
    var btns = createButtonElements(kit);
    function group(orientation, items) {
      return buttonGroup(kit, btns, orientation, items);
    }
    function docExampleCard() {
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
      heading.appendChild(makeTokenText("Compose message", 16, sansMediumStyle, "foreground", varMap, "Title", sansMediumFamily));
      heading.appendChild(makeTokenText("Draft saved just now", 12, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      header.appendChild(heading);
      header.appendChild(btns.buttonPreview("Default", "Sm", {
        label: "Send",
        leftIcon: true,
        icon: "arrow-right"
      }));
      card.appendChild(header);
      var body = makeFrame("Body", "VERTICAL", 16, 16);
      body.fills = [];
      stretchX(body);
      card.appendChild(body);
      var toolbar = makeFrame("Toolbar", "HORIZONTAL", 8);
      stretchX(toolbar);
      toolbar.layoutWrap = "WRAP";
      toolbar.counterAxisAlignItems = "CENTER";
      toolbar.appendChild(group("horizontal", [
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "plus" }
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "minus" }
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "x" }
        }
      ]));
      toolbar.appendChild(group("horizontal", [
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-left" }
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-down" }
        },
        {
          kind: "button",
          variant: "Outline",
          options: { iconOnly: true, icon: "chevron-right" }
        }
      ]));
      toolbar.appendChild(btns.buttonPreview("Outline", "Default", {
        iconOnly: true,
        icon: "plus"
      }));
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
      footer.appendChild(group("horizontal", [
        { kind: "button", variant: "Ghost", options: { label: "Discard" } },
        {
          kind: "button",
          variant: "Default",
          options: { label: "Send message" }
        }
      ]));
      body.appendChild(footer);
      return wrap;
    }
    function buildButtonGroupDocsPage() {
      var page = createDocPage(kit, {
        breadcrumb: "Button Group",
        title: "Button Groups",
        description: "A button group joins related actions into a single, compact control.",
        preview: group("horizontal", [
          { kind: "button", variant: "Outline", options: { label: "Cancel" } },
          { kind: "button", variant: "Default", options: { label: "Save" } }
        ])
      });
      page.appendChild(docSeparator(kit));
      var tileSmall = 357.33;
      var tileTiny = 262;
      var orientations = docGrid([
        docRow([
          docTile(kit, "Horizontal", group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Left" } },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Middle" }
            },
            { kind: "button", variant: "Outline", options: { label: "Right" } }
          ]), tileSmall),
          docTile(kit, "Vertical", group("vertical", [
            { kind: "button", variant: "Outline", options: { label: "Top" } },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Middle" }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Bottom" }
            }
          ]), tileSmall)
        ])
      ]);
      var types = docGrid([
        docRow([
          docTile(kit, "Default", group("horizontal", [
            { kind: "button", options: { label: "Left" } },
            { kind: "button", options: { label: "Right" } }
          ]), tileSmall),
          docTile(kit, "Secondary", group("horizontal", [
            {
              kind: "button",
              variant: "Secondary",
              options: { label: "Left" }
            },
            {
              kind: "button",
              variant: "Secondary",
              options: { label: "Right" }
            }
          ]), tileSmall),
          docTile(kit, "Outline", group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Left" } },
            { kind: "button", variant: "Outline", options: { label: "Right" } }
          ]), tileSmall)
        ])
      ]);
      var labels = docGrid([
        docRow([
          docTile(kit, "Text", group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "One" } },
            { kind: "button", variant: "Outline", options: { label: "Two" } }
          ]), tileTiny),
          docTile(kit, "Icon + text", group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Attach", leftIcon: true, icon: "plus" }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Send", leftIcon: true, icon: "arrow-right" }
            }
          ]), tileTiny),
          docTile(kit, "Icon", group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "plus" }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "minus" }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "x" }
            }
          ]), tileTiny)
        ])
      ]);
      var composition = docGrid([
        docRow([
          docTile(kit, "With separator", group("horizontal", [
            { kind: "button", variant: "Outline", options: { label: "Copy" } },
            { kind: "separator" },
            { kind: "button", variant: "Outline", options: { label: "Paste" } }
          ]), tileSmall),
          docTile(kit, "With text", group("horizontal", [
            { kind: "text", label: "https://" },
            { kind: "button", variant: "Outline", options: { label: "Copy" } }
          ]), tileSmall),
          docTile(kit, "Split action", group("horizontal", [
            { kind: "button", options: { label: "Save" } },
            {
              kind: "button",
              variant: "Outline",
              options: { iconOnly: true, icon: "arrow-right" }
            }
          ]), tileSmall)
        ])
      ]);
      var statesHead = makeFrame("States", "VERTICAL", 16);
      statesHead.fills = [];
      statesHead.appendChild(makeTokenText("States", 14, sansMediumStyle, "foreground", varMap, "States", sansMediumFamily));
      statesHead.appendChild(docGrid([
        docRow([
          docTile(kit, "Rest", group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Left" }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Right" }
            }
          ]), tileSmall),
          docTile(kit, "Disabled", group("horizontal", [
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Left", disabled: true }
            },
            {
              kind: "button",
              variant: "Outline",
              options: { label: "Right", disabled: true }
            }
          ]), tileSmall)
        ])
      ]));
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
      var specRows = [
        { label: "Orientations", values: ["Horizontal", "Vertical"] },
        { label: "Variants", values: ["Primary", "Secondary", "Outline"] },
        {
          label: "Composition",
          values: [
            "Text buttons",
            "Icon buttons",
            "With separator",
            "With text",
            "Split action"
          ]
        },
        { label: "State", values: ["Rest", "Disabled"] },
        { label: "Label Type", values: ["Text", "Icon + Text", "Icon"] },
        {
          label: "Corners",
          values: ["Shared radius between adjacent buttons"]
        }
      ];
      for (var sri = 0;sri < specRows.length; sri++) {
        specs.appendChild(docSpecRow(kit, specRows[sri].label, specRows[sri].values));
        specs.appendChild(docSeparator(kit));
      }
      page.appendChild(docSection(kit, "Specs", null, [specs]));
      applyDocLineHeights(page);
      return page;
    }
    return buildButtonGroupDocsPage();
  }

  // src/lib/snapshot.ts
  function snapshotColor(value) {
    if (!value || !value.length || value.length < 3)
      return null;
    var a = value.length > 3 ? Number(value[3]) : 1;
    if (!(a > 0.001))
      return null;
    return {
      r: Number(value[0]) || 0,
      g: Number(value[1]) || 0,
      b: Number(value[2]) || 0,
      a
    };
  }
  function snapshotPaint(color) {
    var rgba = snapshotColor(color) || { r: 0, g: 0, b: 0, a: 1 };
    return {
      type: "SOLID",
      color: { r: rgba.r, g: rgba.g, b: rgba.b },
      opacity: rgba.a
    };
  }
  function snapshotEffects(list) {
    var effects = [];
    if (!Array.isArray(list))
      return effects;
    for (var i = 0;i < list.length; i++) {
      var item = list[i];
      if (!Array.isArray(item))
        continue;
      var color = snapshotColor(item[4]);
      if (!color)
        continue;
      effects.push({
        type: "DROP_SHADOW",
        color: { r: color.r, g: color.g, b: color.b, a: color.a },
        offset: { x: Number(item[0]) || 0, y: Number(item[1]) || 0 },
        radius: Math.max(Number(item[2]) || 0, 0),
        spread: Number(item[3]) || 0,
        visible: true,
        blendMode: "NORMAL"
      });
    }
    return effects;
  }
  async function loadSnapshotFont(family, style) {
    var families = [family, "Inter"];
    var styles = [
      normalizeFontStyle(style),
      "Regular",
      "Medium",
      "Semi Bold",
      "Bold",
      "Italic"
    ];
    for (var fi = 0;fi < families.length; fi++) {
      for (var si = 0;si < styles.length; si++) {
        try {
          await figma.loadFontAsync({ family: families[fi], style: styles[si] });
          return { family: families[fi], style: styles[si] };
        } catch (e) {}
      }
    }
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    return { family: "Inter", style: "Regular" };
  }
  async function loadSnapshotFonts(pages) {
    var map = {};
    var seen = {};
    for (var pi = 0;pi < pages.length; pi++) {
      var fonts = Array.isArray(pages[pi].fonts) ? pages[pi].fonts : [];
      for (var fi = 0;fi < fonts.length; fi++) {
        var family = String(fonts[fi][0] || "Inter");
        var style = String(fonts[fi][1] || "Regular");
        var key = family + "\x00" + style;
        if (seen[key])
          continue;
        seen[key] = true;
        map[key] = await loadSnapshotFont(family, style);
      }
    }
    return map;
  }
  function boxWidthOr(node, index) {
    var value = Number(node[index]);
    return Number.isFinite(value) && value > 0 ? value : 1;
  }
  function snapshotTextName(text) {
    var clean = String(text || "").replace(/\s+/g, " ").trim();
    return clean.length > 28 ? clean.slice(0, 27) + "…" : clean || "Text";
  }
  async function buildSnapshotPage(page, fonts) {
    var width = Math.max(1, Math.round(Number(page.width) || 1440));
    var height = Math.max(1, Math.round(Number(page.height) || 1));
    var component = figma.createComponent();
    component.name = "Docs / " + String(page.title || page.id || "Page");
    component.resize(width, height);
    component.fills = [snapshotPaint(page.background || [1, 1, 1, 1])];
    component.clipsContent = false;
    var fontList = Array.isArray(page.fonts) ? page.fonts : [];
    var svgList = Array.isArray(page.svgs) ? page.svgs : [];
    var imageList = Array.isArray(page.images) ? page.images : [];
    var nodes = Array.isArray(page.nodes) ? page.nodes : [];
    var stack = [{ node: component, ox: 0, oy: 0 }];
    for (var i = 0;i < nodes.length; i++) {
      var node = nodes[i];
      if (!node || !node.length)
        continue;
      var kind = node[0];
      if (kind === "e") {
        if (stack.length > 1)
          stack.pop();
        continue;
      }
      var frame = stack[stack.length - 1];
      var parent = frame.node;
      var offsetX = frame.ox;
      var offsetY = frame.oy;
      if (kind === "k") {
        var clipFrame = figma.createFrame();
        clipFrame.name = "Clip";
        clipFrame.resize(Math.max(1, Number(node[3]) || 1), Math.max(1, Number(node[4]) || 1));
        clipFrame.fills = [];
        clipFrame.strokes = [];
        clipFrame.cornerRadius = Math.max(0, Number(node[5]) || 0);
        clipFrame.clipsContent = true;
        parent.appendChild(clipFrame);
        clipFrame.x = (Number(node[1]) || 0) - offsetX;
        clipFrame.y = (Number(node[2]) || 0) - offsetY;
        stack.push({
          node: clipFrame,
          ox: Number(node[1]) || 0,
          oy: Number(node[2]) || 0
        });
        continue;
      }
      if (kind === "r") {
        var rect = figma.createRectangle();
        rect.name = "Box";
        rect.resize(Math.max(0.1, Number(node[3]) || 0.1), Math.max(0.1, Number(node[4]) || 0.1));
        var fill = snapshotColor(node[5]);
        rect.fills = fill ? [snapshotPaint(node[5])] : [];
        var stroke = snapshotColor(node[6]);
        var strokeWidth = Number(node[7]) || 0;
        if (stroke && strokeWidth > 0) {
          rect.strokes = [snapshotPaint(node[6])];
          rect.strokeWeight = strokeWidth;
          rect.strokeAlign = "INSIDE";
        }
        var radiusLimit = Math.min(Number(node[3]) || 0.1, Number(node[4]) || 0.1) / 2;
        if (Number(node[8]) > 0)
          rect.topLeftRadius = Math.min(Number(node[8]), radiusLimit);
        if (Number(node[9]) > 0)
          rect.topRightRadius = Math.min(Number(node[9]), radiusLimit);
        if (Number(node[10]) > 0)
          rect.bottomRightRadius = Math.min(Number(node[10]), radiusLimit);
        if (Number(node[11]) > 0)
          rect.bottomLeftRadius = Math.min(Number(node[11]), radiusLimit);
        if (node[13])
          rect.effects = snapshotEffects(node[13]);
        parent.appendChild(rect);
        rect.x = (Number(node[1]) || 0) - offsetX;
        rect.y = (Number(node[2]) || 0) - offsetY;
        rect.opacity = Math.min(1, Math.max(0, Number(node[12]) || 1));
        if (Number(node[14]))
          rect.rotation = Number(node[14]);
      } else if (kind === "t") {
        var fontMeta = fontList[Number(node[5])] || ["Inter", "Regular"];
        var fontKey = String(fontMeta[0] || "Inter") + "\x00" + String(fontMeta[1] || "Regular");
        var textNode = figma.createText();
        textNode.fontName = fonts[fontKey] || {
          family: "Inter",
          style: "Regular"
        };
        textNode.name = snapshotTextName(String(node[13] || ""));
        textNode.fontSize = Math.max(1, Number(node[6]) || 14);
        textNode.fills = [snapshotPaint(node[7])];
        textNode.lineHeight = {
          unit: "PIXELS",
          value: Math.max(1, Number(node[8]) || Number(node[6]) || 14)
        };
        textNode.letterSpacing = { unit: "PIXELS", value: Number(node[9]) || 0 };
        textNode.textAlignHorizontal = node[10] === "center" ? "CENTER" : node[10] === "right" ? "RIGHT" : "LEFT";
        if (node[12] === "underline")
          textNode.textDecoration = "UNDERLINE";
        var lineHeight = Math.max(1, Number(node[8]) || Number(node[6]) || 14);
        var singleLine = Number(node[4]) <= lineHeight * 1.6;
        textNode.textAutoResize = singleLine ? "WIDTH_AND_HEIGHT" : "NONE";
        textNode.characters = String(node[13] || "");
        parent.appendChild(textNode);
        textNode.y = (Number(node[2]) || 0) - offsetY;
        if (singleLine) {
          var boxWidth = Number(node[3]) || textNode.width;
          var offset = node[10] === "center" ? (boxWidth - textNode.width) / 2 : node[10] === "right" ? boxWidth - textNode.width : 0;
          textNode.x = (Number(node[1]) || 0) - offsetX + offset;
        } else {
          textNode.resize(Math.max(1, boxWidthOr(node, 3) + 2), Math.max(1, Number(node[4]) || 1));
          textNode.x = (Number(node[1]) || 0) - offsetX - (node[10] === "center" ? 1 : 0);
        }
        textNode.opacity = Math.min(1, Math.max(0, Number(node[11]) || 1));
        if (Number(node[14]))
          textNode.rotation = Number(node[14]);
      } else if (kind === "s") {
        var markup = svgList[Number(node[5])];
        if (!markup)
          continue;
        try {
          var svgNode = figma.createNodeFromSvg(String(markup));
          parent.appendChild(svgNode);
          svgNode.resize(Math.max(0.1, Number(node[3]) || 0.1), Math.max(0.1, Number(node[4]) || 0.1));
          svgNode.x = (Number(node[1]) || 0) - offsetX;
          svgNode.y = (Number(node[2]) || 0) - offsetY;
          svgNode.opacity = Math.min(1, Math.max(0, Number(node[6]) || 1));
          if (Number(node[7]))
            svgNode.rotation = Number(node[7]);
        } catch (e) {}
      } else if (kind === "i") {
        var source = imageList[Number(node[5])];
        if (!source)
          continue;
        try {
          var raw = String(source);
          var comma = raw.indexOf(",");
          var image = figma.createImage(figma.base64Decode(comma >= 0 ? raw.slice(comma + 1) : raw));
          var imageRect = figma.createRectangle();
          imageRect.name = "Image";
          imageRect.resize(Math.max(0.1, Number(node[3]) || 0.1), Math.max(0.1, Number(node[4]) || 0.1));
          imageRect.fills = [
            { type: "IMAGE", scaleMode: "FILL", imageHash: image.hash }
          ];
          parent.appendChild(imageRect);
          imageRect.x = (Number(node[1]) || 0) - offsetX;
          imageRect.y = (Number(node[2]) || 0) - offsetY;
          imageRect.opacity = Math.min(1, Math.max(0, Number(node[6]) || 1));
          if (Number(node[7]))
            imageRect.rotation = Number(node[7]);
        } catch (e) {}
      }
    }
    return component;
  }

  // src/importer/docs/snapshot-gallery.ts
  async function createSnapshotGallery(ctx) {
    var varMap = ctx.varMap;
    var docs = ctx.docs;
    var root = ctx.root;
    var projectName = ctx.projectName;
    var projectDescription = ctx.projectDescription;
    var sansFamily = ctx.sansFamily;
    var sansSemiboldFamily = ctx.sansSemiboldFamily;
    var sansSemiboldStyle = ctx.sansSemiboldStyle;
    async function buildDocsGallery() {
      root.name = projectName + " · Library";
      var gallery = makeFrame(projectName + " · Documentation", "VERTICAL", 72);
      gallery.fills = solid("#F8FAFC");
      gallery.paddingLeft = gallery.paddingRight = 120;
      gallery.paddingTop = gallery.paddingBottom = 120;
      gallery.cornerRadius = 40;
      figma.currentPage.appendChild(gallery);
      gallery.x = 0;
      gallery.y = 0;
      var eyebrow = makeTokenText("DESIGN SYSTEM", 11, "Medium", "muted-foreground", varMap, "Eyebrow");
      eyebrow.letterSpacing = { unit: "PIXELS", value: 2 };
      gallery.appendChild(eyebrow);
      gallery.appendChild(makeWrappedText(projectName + " Design System", 56, sansSemiboldStyle, "foreground", varMap, 1100, "Title", sansSemiboldFamily));
      gallery.appendChild(makeWrappedText(projectDescription || "Every documentation page, rebuilt as editable Figma layers.", 18, "Regular", "muted-foreground", varMap, 900, "Description", sansFamily));
      var fonts = await loadSnapshotFonts(docs);
      var groups = [
        { name: "Overview", cols: 3 },
        { name: "Components", cols: 3 },
        { name: "Preview", cols: 2 }
      ];
      for (var gi = 0;gi < groups.length; gi++) {
        var pages = [];
        for (var di = 0;di < docs.length; di++) {
          if (docs[di].group === groups[gi].name)
            pages.push(docs[di]);
        }
        if (!pages.length)
          continue;
        var section = makeFrame("Section · " + groups[gi].name, "VERTICAL", 24);
        section.fills = [];
        var sectionTitle = makeTokenText(groups[gi].name.toUpperCase(), 11, "Medium", "muted-foreground", varMap, "Section Title");
        sectionTitle.letterSpacing = { unit: "PIXELS", value: 1.4 };
        section.appendChild(sectionTitle);
        var row = null;
        for (var pi = 0;pi < pages.length; pi++) {
          if (pi % groups[gi].cols === 0) {
            row = makeFrame("Row", "HORIZONTAL", 96);
            row.fills = [];
            row.counterAxisAlignItems = "MIN";
            section.appendChild(row);
          }
          var page = pages[pi];
          var cell = makeFrame("Page · " + String(page.title || page.id || "Page"), "VERTICAL", 12);
          cell.fills = [];
          var caption = makeFrame("Caption", "HORIZONTAL", 10);
          caption.fills = [];
          caption.counterAxisAlignItems = "CENTER";
          caption.appendChild(makeTokenText(String(page.title || page.id || "Page"), 15, sansSemiboldStyle, "foreground", varMap, "Title", sansSemiboldFamily));
          caption.appendChild(makeTokenText(String(Math.round(Number(page.width) || 1440)) + " × " + String(Math.round(Number(page.height) || 1)), 11, "Regular", "muted-foreground", varMap, "Size", sansFamily));
          cell.appendChild(caption);
          cell.appendChild(await buildSnapshotPage(page, fonts));
          if (row)
            row.appendChild(cell);
        }
        gallery.appendChild(section);
      }
      root.x = gallery.x + gallery.width + 160;
      root.y = 0;
      return gallery;
    }
    return buildDocsGallery();
  }

  // src/lib/components.ts
  function makeComponent(name, mode, gap, padX, padY) {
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
  function layoutComponentSet(set, columns, pad, gapX, gapY) {
    var p = pad == null ? 32 : pad;
    var gx = gapX == null ? 20 : gapX;
    var gy = gapY == null ? 20 : gapY;
    var cols = columns || set.children.length || 1;
    var x = p;
    var y = p;
    var rowH = 0;
    var maxRight = 0;
    for (var i = 0;i < set.children.length; i++) {
      var child = set.children[i];
      if (i > 0 && i % cols === 0) {
        x = p;
        y += rowH + gy;
        rowH = 0;
      }
      child.x = x;
      child.y = y;
      x += child.width + gx;
      if (child.height > rowH)
        rowH = child.height;
      if (x - gx > maxRight)
        maxRight = x - gx;
    }
    set.resize(Math.max(maxRight + p, p * 2), y + rowH + p);
  }
  function makeComponentSet(name, variants, columns) {
    var comps = [];
    for (var i = 0;i < variants.length; i++) {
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
  function bindFieldProperties(set, labelDefault, helperDefault) {
    var labelKey = set.addComponentProperty("Label", "TEXT", labelDefault);
    var showLabelKey = set.addComponentProperty("Show label", "BOOLEAN", true);
    var helperKey = set.addComponentProperty("Helper text", "TEXT", helperDefault);
    var showHelperKey = set.addComponentProperty("Show helper", "BOOLEAN", true);
    function bind(variant2, layerName, charactersKey, visibleKey) {
      var matches = variant2.findAll(function(node) {
        return node.name === layerName;
      });
      for (var i2 = 0;i2 < matches.length; i2++) {
        matches[i2].componentPropertyReferences = {
          characters: charactersKey,
          visible: visibleKey
        };
      }
    }
    for (var i = 0;i < set.children.length; i++) {
      var variant = set.children[i];
      bind(variant, "Label", labelKey, showLabelKey);
      bind(variant, "Helper", helperKey, showHelperKey);
    }
  }

  // src/importer/components/display.ts
  function createDisplayComponents(kit) {
    var varMap = kit.varMap;
    var rad = kit.rad;
    var sansFamily = kit.sansFamily;
    var uiMediumFamily = kit.uiMediumFamily;
    var uiMediumStyle = kit.uiMediumStyle;
    var shadow = kit.shadow;
    var miniButton = kit.miniButton;
    function buildCardComponent(size) {
      var small = size === "Sm";
      var pad = small ? 16 : 24;
      var c = makeComponent("Card", "VERTICAL", 12, pad, pad);
      c.resize(320, 200);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.cornerRadius = rad(2.6);
      c.fills = tokenPaint("card", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.effects = makeShadows(shadow, 0.8);
      var header = makeFrame("Header", "VERTICAL", 4);
      header.fills = [];
      header.appendChild(makeTokenText("Card Title", small ? 14 : 16, uiMediumStyle, "card-foreground", varMap, "Title", uiMediumFamily));
      header.appendChild(makeTokenText("Card description goes here.", 13, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      c.appendChild(header);
      var content = makeFrame("Content", "VERTICAL", 0);
      content.fills = [];
      content.appendChild(makeTokenText("Card content with supporting text.", 13, "Regular", "card-foreground", varMap, "Body", sansFamily));
      c.appendChild(content);
      var footer = makeFrame("Footer", "HORIZONTAL", 8);
      footer.resize(320 - pad * 2, 1);
      footer.primaryAxisSizingMode = "FIXED";
      footer.counterAxisSizingMode = "AUTO";
      footer.fills = [];
      footer.primaryAxisAlignItems = "MAX";
      footer.counterAxisAlignItems = "CENTER";
      footer.appendChild(miniButton("Cancel", "outline"));
      footer.appendChild(miniButton("Continue", "default"));
      c.appendChild(footer);
      return c;
    }
    function buildAvatarComponent(sizeName, px, fontSize) {
      var c = makeComponent("Avatar", "HORIZONTAL", 0);
      c.resize(px, px);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.primaryAxisAlignItems = "CENTER";
      c.counterAxisAlignItems = "CENTER";
      c.cornerRadius = px / 2;
      c.fills = tokenPaint("muted", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.appendChild(makeTokenText("IR", fontSize, uiMediumStyle, "muted-foreground", varMap, "Fallback", uiMediumFamily));
      return c;
    }
    function buildTableComponent(striped) {
      function cell(text, width, header, colorToken) {
        var cellFrame = makeFrame("Cell", "HORIZONTAL", 0);
        cellFrame.resize(width, 24);
        cellFrame.primaryAxisSizingMode = "FIXED";
        cellFrame.counterAxisSizingMode = "FIXED";
        cellFrame.primaryAxisAlignItems = "MIN";
        cellFrame.counterAxisAlignItems = "CENTER";
        cellFrame.appendChild(makeTokenText(text, 13, header ? uiMediumStyle : "Regular", colorToken, varMap, "Text", header ? uiMediumFamily : sansFamily));
        return cellFrame;
      }
      function tableRow(cells, header, bg) {
        var row = makeFrame("Row", "HORIZONTAL", 0);
        row.paddingLeft = row.paddingRight = 16;
        row.paddingTop = row.paddingBottom = 12;
        row.resize(480, 44);
        row.primaryAxisSizingMode = "FIXED";
        row.counterAxisSizingMode = "AUTO";
        row.counterAxisAlignItems = "CENTER";
        if (bg && bg.length)
          row.fills = bg;
        row.strokes = tokenPaint("border", varMap);
        row.strokeWeight = 1;
        row.strokeAlign = "INSIDE";
        row.strokeTopWeight = 0;
        row.strokeLeftWeight = 0;
        row.strokeRightWeight = 0;
        row.strokeBottomWeight = 1;
        row.appendChild(cell(cells[0], 180, header, header ? "card-foreground" : "foreground"));
        row.appendChild(cell(cells[1], 140, header, header ? "card-foreground" : "muted-foreground"));
        row.appendChild(cell(cells[2], 128, header, header ? "card-foreground" : "muted-foreground"));
        return row;
      }
      var c = makeComponent("Table", "VERTICAL", 0);
      c.resize(480, 200);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.cornerRadius = rad(1.2);
      c.fills = tokenPaint("card", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.clipsContent = true;
      c.appendChild(tableRow(["Name", "Status", "Role"], true, tokenPaint("muted", varMap)));
      var rows = [
        ["Alice Johnson", "Active", "Admin"],
        ["Bob Smith", "Pending", "Editor"],
        ["Carol Lee", "Active", "Viewer"]
      ];
      for (var ri = 0;ri < rows.length; ri++) {
        var rowBg = striped && ri % 2 === 1 ? fade(tokenPaint("muted", varMap), 0.5) : null;
        c.appendChild(tableRow(rows[ri], false, rowBg));
      }
      return c;
    }
    function buildProgressComponent(value) {
      var c = makeComponent("Progress", "HORIZONTAL", 0);
      c.resize(240, 12);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.cornerRadius = 999;
      c.clipsContent = true;
      c.fills = tokenPaint("muted", varMap);
      var width = Math.max(1, Math.round(240 * value / 100));
      c.appendChild(makeBox("Indicator", width, 12, tokenPaint("primary", varMap), 999));
      return c;
    }
    function buildSkeletonComponent(type) {
      var c = makeComponent("Skeleton", "HORIZONTAL", 0);
      c.fills = tokenPaint("muted", varMap);
      if (type === "Text") {
        c.resize(240, 12);
        c.cornerRadius = rad(1.8);
      } else if (type === "Circle") {
        c.resize(40, 40);
        c.cornerRadius = 20;
      } else {
        c.resize(280, 160);
        c.cornerRadius = rad(2.6);
      }
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      return c;
    }
    function buildSeparatorComponent(orientation) {
      var c = makeComponent("Separator", "HORIZONTAL", 0);
      c.fills = tokenPaint("border", varMap);
      if (orientation === "Vertical") {
        c.resize(1, 80);
      } else {
        c.resize(240, 1);
      }
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      return c;
    }
    return {
      buildCardComponent,
      buildAvatarComponent,
      buildTableComponent,
      buildProgressComponent,
      buildSkeletonComponent,
      buildSeparatorComponent
    };
  }

  // src/importer/ui-kit.ts
  function createUiKit(ctx) {
    var varMap = ctx.varMap;
    var rad = ctx.rad;
    var sansFamily = ctx.sansFamily;
    var uiMediumFamily = ctx.uiMediumFamily;
    var uiMediumStyle = ctx.uiMediumStyle;
    function addSetBlock(parent, title, set) {
      var block = makeFrame("Block · " + title, "VERTICAL", 10);
      block.fills = [];
      block.appendChild(makeText(title, 14, "Medium", "#334155", "Label"));
      block.appendChild(set);
      parent.appendChild(block);
    }
    function miniButton(label, variant) {
      var b = makeFrame("Button", "HORIZONTAL", 0);
      b.paddingLeft = b.paddingRight = 12;
      b.paddingTop = b.paddingBottom = 6;
      b.cornerRadius = rad(0.8);
      b.primaryAxisAlignItems = "CENTER";
      b.counterAxisAlignItems = "CENTER";
      if (variant === "default") {
        b.fills = tokenPaint("primary", varMap);
      } else if (variant === "destructive") {
        b.fills = tokenPaint("destructive", varMap);
      } else {
        b.fills = [];
        b.strokes = tokenPaint("border", varMap);
        b.strokeWeight = 1;
        b.strokeAlign = "INSIDE";
      }
      var fg = variant === "default" ? "primary-foreground" : variant === "destructive" ? "destructive-foreground" : "foreground";
      b.appendChild(makeTokenText(label, 12, uiMediumStyle, fg, varMap, "Label", uiMediumFamily));
      return b;
    }
    function avatarCircle(px, initials, fontSize) {
      var f = makeFrame("Avatar", "HORIZONTAL", 0);
      f.resize(px, px);
      f.primaryAxisSizingMode = "FIXED";
      f.counterAxisSizingMode = "FIXED";
      f.primaryAxisAlignItems = "CENTER";
      f.counterAxisAlignItems = "CENTER";
      f.cornerRadius = px / 2;
      f.fills = tokenPaint("muted", varMap);
      f.strokes = tokenPaint("border", varMap);
      f.strokeWeight = 1;
      f.strokeAlign = "INSIDE";
      f.appendChild(makeTokenText(initials, fontSize, uiMediumStyle, "muted-foreground", varMap, "Fallback", uiMediumFamily));
      return f;
    }
    function bubble(text, mine, maxWidth) {
      var row = makeFrame("Message", "HORIZONTAL", 8);
      row.layoutAlign = "STRETCH";
      row.fills = [];
      row.primaryAxisAlignItems = mine ? "MAX" : "MIN";
      row.counterAxisAlignItems = "MIN";
      if (!mine)
        row.appendChild(avatarCircle(28, "IR", 10));
      var body = makeFrame("Bubble", "VERTICAL", 6, 14, 11);
      body.counterAxisSizingMode = "FIXED";
      body.counterAxisAlignItems = "MIN";
      body.cornerRadius = rad(1.8);
      body.fills = mine ? tokenPaint("primary", varMap) : tokenPaint("muted", varMap);
      var textNode = makeWrappedText(text, 12, "Regular", mine ? "primary-foreground" : "foreground", varMap, maxWidth, "Text", sansFamily);
      body.appendChild(textNode);
      row.appendChild(body);
      return row;
    }
    return {
      ...ctx,
      addSetBlock,
      miniButton,
      avatarCircle,
      bubble
    };
  }

  // src/importer/sections/display.ts
  function buildDisplaySection(ctx) {
    var root = ctx.root;
    var kit = createUiKit(ctx);
    var addSetBlock = kit.addSetBlock;
    var {
      buildCardComponent,
      buildAvatarComponent,
      buildTableComponent,
      buildProgressComponent,
      buildSkeletonComponent,
      buildSeparatorComponent
    } = createDisplayComponents(kit);
    var secDisplay = makeSectionFrame("Components · Display", "Data Display", "Cards, avatars, tables, progress, and placeholders");
    var displayWrap = makeFrame("Components", "VERTICAL", 32);
    displayWrap.fills = [];
    addSetBlock(displayWrap, "Card", makeComponentSet("Card", [
      {
        name: "Size=Default",
        build: function() {
          return buildCardComponent("Default");
        }
      },
      {
        name: "Size=Sm",
        build: function() {
          return buildCardComponent("Sm");
        }
      }
    ], 2));
    addSetBlock(displayWrap, "Avatar", makeComponentSet("Avatar", [
      {
        name: "Size=Sm",
        build: function() {
          return buildAvatarComponent("Sm", 24, 10);
        }
      },
      {
        name: "Size=Default",
        build: function() {
          return buildAvatarComponent("Default", 32, 12);
        }
      },
      {
        name: "Size=Lg",
        build: function() {
          return buildAvatarComponent("Lg", 40, 14);
        }
      }
    ], 3));
    addSetBlock(displayWrap, "Table", makeComponentSet("Table", [
      {
        name: "Variant=Default",
        build: function() {
          return buildTableComponent(false);
        }
      },
      {
        name: "Variant=Striped",
        build: function() {
          return buildTableComponent(true);
        }
      }
    ], 2));
    addSetBlock(displayWrap, "Progress", makeComponentSet("Progress", [
      {
        name: "Value=0",
        build: function() {
          return buildProgressComponent(0);
        }
      },
      {
        name: "Value=25",
        build: function() {
          return buildProgressComponent(25);
        }
      },
      {
        name: "Value=50",
        build: function() {
          return buildProgressComponent(50);
        }
      },
      {
        name: "Value=75",
        build: function() {
          return buildProgressComponent(75);
        }
      },
      {
        name: "Value=100",
        build: function() {
          return buildProgressComponent(100);
        }
      }
    ], 3));
    addSetBlock(displayWrap, "Skeleton", makeComponentSet("Skeleton", [
      {
        name: "Type=Text",
        build: function() {
          return buildSkeletonComponent("Text");
        }
      },
      {
        name: "Type=Circle",
        build: function() {
          return buildSkeletonComponent("Circle");
        }
      },
      {
        name: "Type=Card",
        build: function() {
          return buildSkeletonComponent("Card");
        }
      }
    ], 3));
    addSetBlock(displayWrap, "Separator", makeComponentSet("Separator", [
      {
        name: "Orientation=Horizontal",
        build: function() {
          return buildSeparatorComponent("Horizontal");
        }
      },
      {
        name: "Orientation=Vertical",
        build: function() {
          return buildSeparatorComponent("Vertical");
        }
      }
    ], 2));
    secDisplay.appendChild(displayWrap);
    root.appendChild(secDisplay);
  }

  // src/importer/components/forms.ts
  function createFormComponents(kit) {
    var varMap = kit.varMap;
    var rad = kit.rad;
    var sansFamily = kit.sansFamily;
    var uiMediumFamily = kit.uiMediumFamily;
    var uiMediumStyle = kit.uiMediumStyle;
    function buildInputComponent(state) {
      var c = makeComponent("Input", "VERTICAL", 6);
      c.resize(240, 1);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      var label = makeTokenText("Email", 13, uiMediumStyle, state === "Disabled" ? "muted-foreground" : "foreground", varMap, "Label", uiMediumFamily);
      label.textAutoResize = "HEIGHT";
      label.resize(240, 18);
      c.appendChild(label);
      var field = makeFrame("Field", "HORIZONTAL", 0, 12);
      field.resize(240, 36);
      field.primaryAxisSizingMode = "FIXED";
      field.counterAxisSizingMode = "FIXED";
      field.primaryAxisAlignItems = "MIN";
      field.counterAxisAlignItems = "CENTER";
      field.cornerRadius = rad(2.2);
      field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
      if (state === "Focus") {
        field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
        field.strokeWeight = 2;
        field.strokeAlign = "INSIDE";
      } else if (state === "Invalid") {
        field.strokes = tokenPaint("destructive", varMap, "#DC2626");
        field.strokeWeight = 1;
        field.strokeAlign = "INSIDE";
      } else if (state === "Disabled") {
        field.opacity = 0.5;
      }
      var inputToken = state === "Default" || state === "Disabled" ? "muted-foreground" : "foreground";
      var inputText = state === "Default" || state === "Disabled" ? "Placeholder" : "Input value";
      field.appendChild(makeTokenText(inputText, 14, "Regular", inputToken, varMap, "Value", sansFamily));
      c.appendChild(field);
      var helper = makeTokenText("We'll never share your email.", 12, "Regular", state === "Invalid" ? "destructive" : "muted-foreground", varMap, "Helper", sansFamily);
      helper.textAutoResize = "HEIGHT";
      helper.resize(240, 16);
      c.appendChild(helper);
      return c;
    }
    function buildTextareaComponent(state) {
      var c = makeComponent("Textarea", "VERTICAL", 6);
      c.resize(260, 1);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      var label = makeTokenText("Message", 13, uiMediumStyle, state === "Disabled" ? "muted-foreground" : "foreground", varMap, "Label", uiMediumFamily);
      label.textAutoResize = "HEIGHT";
      label.resize(260, 18);
      c.appendChild(label);
      var field = makeFrame("Field", "VERTICAL", 0, 12);
      field.resize(260, 96);
      field.primaryAxisSizingMode = "FIXED";
      field.counterAxisSizingMode = "FIXED";
      field.primaryAxisAlignItems = "MIN";
      field.counterAxisAlignItems = "MIN";
      field.cornerRadius = rad(1.8);
      field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
      if (state === "Focus") {
        field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
        field.strokeWeight = 2;
        field.strokeAlign = "INSIDE";
      } else if (state === "Invalid") {
        field.strokes = tokenPaint("destructive", varMap, "#DC2626");
        field.strokeWeight = 1;
        field.strokeAlign = "INSIDE";
      } else if (state === "Disabled") {
        field.opacity = 0.5;
      }
      var taToken = state === "Default" || state === "Disabled" ? "muted-foreground" : "foreground";
      var taText = state === "Default" || state === "Disabled" ? "Write something..." : "Textarea value";
      var ta = makeTokenText(taText, 14, "Regular", taToken, varMap, "Value", sansFamily);
      ta.textAutoResize = "HEIGHT";
      ta.resize(236, 24);
      field.appendChild(ta);
      c.appendChild(field);
      var helper = makeTokenText("You can write up to 500 characters.", 12, "Regular", state === "Invalid" ? "destructive" : "muted-foreground", varMap, "Helper", sansFamily);
      helper.textAutoResize = "HEIGHT";
      helper.resize(260, 16);
      c.appendChild(helper);
      return c;
    }
    function buildLabelComponent(state) {
      var c = makeComponent("Label", "HORIZONTAL", 0);
      c.fills = [];
      c.appendChild(makeTokenText("Label", 14, uiMediumStyle, state === "Disabled" ? "muted-foreground" : "foreground", varMap, "Label", uiMediumFamily));
      if (state === "Disabled")
        c.opacity = 0.5;
      return c;
    }
    function buildCheckboxComponent(state) {
      var c = makeComponent("Checkbox", "HORIZONTAL", 0);
      c.resize(16, 16);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.primaryAxisAlignItems = "CENTER";
      c.counterAxisAlignItems = "CENTER";
      c.cornerRadius = 5;
      var checked = state === "Checked" || state === "Indeterminate";
      c.fills = checked ? tokenPaint("primary", varMap) : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
      if (state === "Checked") {
        c.appendChild(makeIcon("check", tokenHex("primary-foreground", "#FFFFFF"), 14));
      } else if (state === "Indeterminate") {
        c.appendChild(makeIcon("minus", tokenHex("primary-foreground", "#FFFFFF"), 14));
      }
      if (state === "Disabled")
        c.opacity = 0.5;
      return c;
    }
    function buildRadioComponent(state) {
      var c = makeComponent("Radio Group", "HORIZONTAL", 10);
      c.fills = [];
      c.counterAxisAlignItems = "CENTER";
      var selected = state === "Selected";
      var control = makeFrame("Control", "NONE");
      control.resize(16, 16);
      control.clipsContent = false;
      var circle = makeCircle("Circle", 16, selected ? tokenPaint("primary", varMap) : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9));
      circle.x = 0;
      circle.y = 0;
      control.appendChild(circle);
      if (selected) {
        var dot = makeCircle("Indicator", 8, solid(tokenHex("primary-foreground", "#FFFFFF")));
        dot.x = 4;
        dot.y = 4;
        control.appendChild(dot);
      }
      c.appendChild(control);
      c.appendChild(makeTokenText("Option", 14, "Regular", "foreground", varMap, "Label", sansFamily));
      if (state === "Disabled")
        c.opacity = 0.5;
      return c;
    }
    function buildSwitchComponent(state) {
      var on = state === "On";
      var c = makeComponent("Switch", "HORIZONTAL", 0, 2, 0);
      c.resize(44, 20);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.primaryAxisAlignItems = on ? "MAX" : "MIN";
      c.counterAxisAlignItems = "CENTER";
      c.cornerRadius = 999;
      c.fills = on ? tokenPaint("primary", varMap) : fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9);
      if (state === "Disabled")
        c.opacity = 0.5;
      c.appendChild(makeBox("Thumb", 24, 16, solid(tokenHex("background", "#FFFFFF")), 999));
      return c;
    }
    function buildSelectComponent(state) {
      var c = makeComponent("Select", "VERTICAL", 6);
      c.resize(220, 1);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      var label = makeTokenText("Country", 13, uiMediumStyle, state === "Disabled" ? "muted-foreground" : "foreground", varMap, "Label", uiMediumFamily);
      label.textAutoResize = "HEIGHT";
      label.resize(220, 18);
      c.appendChild(label);
      var field = makeFrame("Field", "HORIZONTAL", 8, 12);
      field.resize(220, 36);
      field.primaryAxisSizingMode = "FIXED";
      field.counterAxisSizingMode = "FIXED";
      field.primaryAxisAlignItems = "MIN";
      field.counterAxisAlignItems = "CENTER";
      field.cornerRadius = rad(2.2);
      field.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
      if (state === "Focus") {
        field.strokes = tokenPaint("ring", varMap, "#A3A3A3");
        field.strokeWeight = 2;
        field.strokeAlign = "INSIDE";
      } else if (state === "Invalid") {
        field.strokes = tokenPaint("destructive", varMap, "#DC2626");
        field.strokeWeight = 1;
        field.strokeAlign = "INSIDE";
      } else if (state === "Disabled") {
        field.opacity = 0.5;
      }
      var value = makeTokenText("Select an option", 14, "Regular", "muted-foreground", varMap, "Value", sansFamily);
      value.layoutGrow = 1;
      field.appendChild(value);
      field.appendChild(makeIcon("chevron-down", tokenHex("muted-foreground", "#737373"), 16));
      c.appendChild(field);
      var helper = makeTokenText("Select the country for shipping.", 12, "Regular", state === "Invalid" ? "destructive" : "muted-foreground", varMap, "Helper", sansFamily);
      helper.textAutoResize = "HEIGHT";
      helper.resize(220, 16);
      c.appendChild(helper);
      return c;
    }
    return {
      buildInputComponent,
      buildTextareaComponent,
      buildLabelComponent,
      buildCheckboxComponent,
      buildRadioComponent,
      buildSwitchComponent,
      buildSelectComponent
    };
  }

  // src/importer/sections/forms.ts
  function buildFormsSection(ctx) {
    var root = ctx.root;
    var kit = createUiKit(ctx);
    var addSetBlock = kit.addSetBlock;
    var {
      buildInputComponent,
      buildTextareaComponent,
      buildLabelComponent,
      buildCheckboxComponent,
      buildRadioComponent,
      buildSwitchComponent,
      buildSelectComponent
    } = createFormComponents(kit);
    var secForms = makeSectionFrame("Components · Forms", "Form Controls", "Inputs, labels, selection controls, and select menus");
    var formWrap = makeFrame("Components", "VERTICAL", 32);
    formWrap.fills = [];
    var inputSet = makeComponentSet("Input", [
      {
        name: "State=Default",
        build: function() {
          return buildInputComponent("Default");
        }
      },
      {
        name: "State=Focus",
        build: function() {
          return buildInputComponent("Focus");
        }
      },
      {
        name: "State=Invalid",
        build: function() {
          return buildInputComponent("Invalid");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildInputComponent("Disabled");
        }
      }
    ], 2);
    bindFieldProperties(inputSet, "Email", "We'll never share your email.");
    addSetBlock(formWrap, "Input", inputSet);
    var textareaSet = makeComponentSet("Textarea", [
      {
        name: "State=Default",
        build: function() {
          return buildTextareaComponent("Default");
        }
      },
      {
        name: "State=Focus",
        build: function() {
          return buildTextareaComponent("Focus");
        }
      },
      {
        name: "State=Invalid",
        build: function() {
          return buildTextareaComponent("Invalid");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildTextareaComponent("Disabled");
        }
      }
    ], 2);
    bindFieldProperties(textareaSet, "Message", "You can write up to 500 characters.");
    addSetBlock(formWrap, "Textarea", textareaSet);
    addSetBlock(formWrap, "Label", makeComponentSet("Label", [
      {
        name: "State=Default",
        build: function() {
          return buildLabelComponent("Default");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildLabelComponent("Disabled");
        }
      }
    ], 2));
    addSetBlock(formWrap, "Checkbox", makeComponentSet("Checkbox", [
      {
        name: "State=Unchecked",
        build: function() {
          return buildCheckboxComponent("Unchecked");
        }
      },
      {
        name: "State=Checked",
        build: function() {
          return buildCheckboxComponent("Checked");
        }
      },
      {
        name: "State=Indeterminate",
        build: function() {
          return buildCheckboxComponent("Indeterminate");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildCheckboxComponent("Disabled");
        }
      }
    ], 4));
    addSetBlock(formWrap, "Radio Group", makeComponentSet("Radio Group", [
      {
        name: "State=Unselected",
        build: function() {
          return buildRadioComponent("Unselected");
        }
      },
      {
        name: "State=Selected",
        build: function() {
          return buildRadioComponent("Selected");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildRadioComponent("Disabled");
        }
      }
    ], 3));
    addSetBlock(formWrap, "Switch", makeComponentSet("Switch", [
      {
        name: "State=Off",
        build: function() {
          return buildSwitchComponent("Off");
        }
      },
      {
        name: "State=On",
        build: function() {
          return buildSwitchComponent("On");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildSwitchComponent("Disabled");
        }
      }
    ], 3));
    var selectSet = makeComponentSet("Select", [
      {
        name: "State=Default",
        build: function() {
          return buildSelectComponent("Default");
        }
      },
      {
        name: "State=Focus",
        build: function() {
          return buildSelectComponent("Focus");
        }
      },
      {
        name: "State=Invalid",
        build: function() {
          return buildSelectComponent("Invalid");
        }
      },
      {
        name: "State=Disabled",
        build: function() {
          return buildSelectComponent("Disabled");
        }
      }
    ], 2);
    bindFieldProperties(selectSet, "Country", "Select the country for shipping.");
    addSetBlock(formWrap, "Select", selectSet);
    secForms.appendChild(formWrap);
    root.appendChild(secForms);
  }

  // src/importer/components/interactive.ts
  function createInteractiveComponents(kit) {
    var varMap = kit.varMap;
    var rad = kit.rad;
    var sansFamily = kit.sansFamily;
    var uiMediumFamily = kit.uiMediumFamily;
    var uiMediumStyle = kit.uiMediumStyle;
    var shadow = kit.shadow;
    function buildToggleComponent(variant, state) {
      var outline = variant === "Outline";
      var on = state === "On";
      var c = makeComponent("Toggle", "HORIZONTAL", 6, 14, 0);
      c.resize(90, 36);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.primaryAxisAlignItems = "CENTER";
      c.counterAxisAlignItems = "CENTER";
      c.cornerRadius = rad(3);
      if (on) {
        c.fills = tokenPaint("muted", varMap);
      } else {
        c.fills = [];
      }
      if (outline) {
        c.strokes = tokenPaint("input", varMap);
        c.strokeWeight = 1;
        c.strokeAlign = "INSIDE";
      }
      c.appendChild(makeTokenText("Toggle", 13, uiMediumStyle, on ? "foreground" : "muted-foreground", varMap, "Label", uiMediumFamily));
      return c;
    }
    function buildSliderComponent(value) {
      var c = makeComponent("Slider", "NONE");
      c.resize(240, 24);
      c.fills = [];
      var track = makeBox("Track", 240, 8, fade(tokenPaint("input", varMap, "#E5E5E5"), 0.9), 999);
      track.x = 0;
      track.y = 8;
      c.appendChild(track);
      var rangeW = Math.round(240 * value / 100);
      if (rangeW > 0) {
        var range = makeBox("Range", rangeW, 8, tokenPaint("primary", varMap), 999);
        range.x = 0;
        range.y = 8;
        c.appendChild(range);
      }
      var thumb = makeBox("Thumb", 24, 16, solid(tokenHex("background", "#FFFFFF")), 999, tokenPaint("border", varMap));
      thumb.x = Math.max(0, Math.min(216, Math.round((240 - 24) * value / 100)));
      thumb.y = 4;
      c.appendChild(thumb);
      return c;
    }
    function buildScrollAreaComponent(vertical) {
      var c = makeComponent("Scroll Area", "NONE");
      c.resize(240, 120);
      c.fills = tokenPaint("card", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.cornerRadius = rad(1.4);
      c.clipsContent = true;
      for (var li = 0;li < 5; li++) {
        var line = makeBox("Line", 180, 8, tokenPaint("muted", varMap), 4);
        line.x = 12;
        line.y = 12 + li * 20;
        c.appendChild(line);
      }
      if (vertical) {
        var vbar = makeBox("Scrollbar", 8, 100, fade(tokenPaint("muted", varMap), 0.8), 4);
        vbar.x = 224;
        vbar.y = 10;
        c.appendChild(vbar);
        var vthumb = makeBox("Thumb", 8, 44, tokenPaint("border", varMap), 4);
        vthumb.x = 224;
        vthumb.y = 10;
        c.appendChild(vthumb);
      } else {
        var hbar = makeBox("Scrollbar", 220, 8, fade(tokenPaint("muted", varMap), 0.8), 4);
        hbar.x = 10;
        hbar.y = 104;
        c.appendChild(hbar);
        var hthumb = makeBox("Thumb", 96, 8, tokenPaint("border", varMap), 4);
        hthumb.x = 10;
        hthumb.y = 104;
        c.appendChild(hthumb);
      }
      return c;
    }
    function buildCalendarComponent(selectedDay) {
      var c = makeComponent("Calendar", "VERTICAL", 12, 16, 16);
      c.resize(280, 300);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "CENTER";
      c.cornerRadius = rad(2.2);
      c.fills = tokenPaint("card", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.effects = makeShadows(shadow, 0.8);
      var header = makeFrame("Header", "HORIZONTAL", 8);
      header.resize(248, 24);
      header.primaryAxisSizingMode = "FIXED";
      header.counterAxisSizingMode = "AUTO";
      header.counterAxisAlignItems = "CENTER";
      header.appendChild(makeIcon("chevron-left", tokenHex("muted-foreground", "#737373"), 16));
      var month = makeTokenText("November 2026", 14, uiMediumStyle, "foreground", varMap, "Month", uiMediumFamily);
      month.layoutGrow = 1;
      month.textAlignHorizontal = "CENTER";
      header.appendChild(month);
      header.appendChild(makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 16));
      c.appendChild(header);
      var weekdays = makeFrame("Weekdays", "HORIZONTAL", 0);
      weekdays.fills = [];
      var dayNames = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
      for (var wi = 0;wi < dayNames.length; wi++) {
        var wd = makeFrame("Weekday", "HORIZONTAL", 0);
        wd.resize(32, 20);
        wd.primaryAxisSizingMode = "FIXED";
        wd.counterAxisSizingMode = "FIXED";
        wd.primaryAxisAlignItems = "CENTER";
        wd.counterAxisAlignItems = "CENTER";
        wd.appendChild(makeTokenText(dayNames[wi], 10, "Regular", "muted-foreground", varMap, "Label", sansFamily));
        weekdays.appendChild(wd);
      }
      c.appendChild(weekdays);
      var day = 1;
      for (var dr = 0;dr < 5; dr++) {
        var week = makeFrame("Week", "HORIZONTAL", 0);
        week.fills = [];
        for (var dc = 0;dc < 7; dc++) {
          var cellDay = makeFrame("Day", "HORIZONTAL", 0);
          cellDay.resize(32, 32);
          cellDay.primaryAxisSizingMode = "FIXED";
          cellDay.counterAxisSizingMode = "FIXED";
          cellDay.primaryAxisAlignItems = "CENTER";
          cellDay.counterAxisAlignItems = "CENTER";
          cellDay.cornerRadius = 16;
          if (day <= 30) {
            var selected = selectedDay !== null && day === selectedDay;
            if (selected)
              cellDay.fills = tokenPaint("primary", varMap);
            cellDay.appendChild(makeTokenText(String(day), 12, selected ? uiMediumStyle : "Regular", selected ? "primary-foreground" : "foreground", varMap, "Date", selected ? uiMediumFamily : sansFamily));
            day++;
          }
          week.appendChild(cellDay);
        }
        c.appendChild(week);
      }
      return c;
    }
    return {
      buildToggleComponent,
      buildSliderComponent,
      buildScrollAreaComponent,
      buildCalendarComponent
    };
  }

  // src/importer/sections/interactive.ts
  function buildInteractiveSection(ctx) {
    var root = ctx.root;
    var kit = createUiKit(ctx);
    var addSetBlock = kit.addSetBlock;
    var {
      buildToggleComponent,
      buildSliderComponent,
      buildScrollAreaComponent,
      buildCalendarComponent
    } = createInteractiveComponents(kit);
    var secInteractive = makeSectionFrame("Components · Interactive", "Interactive Controls", "Toggles, sliders, scroll areas, and calendars");
    var interactiveWrap = makeFrame("Components", "VERTICAL", 32);
    interactiveWrap.fills = [];
    addSetBlock(interactiveWrap, "Toggle", makeComponentSet("Toggle", [
      {
        name: "Variant=Default, State=Off",
        build: function() {
          return buildToggleComponent("Default", "Off");
        }
      },
      {
        name: "Variant=Default, State=On",
        build: function() {
          return buildToggleComponent("Default", "On");
        }
      },
      {
        name: "Variant=Outline, State=Off",
        build: function() {
          return buildToggleComponent("Outline", "Off");
        }
      },
      {
        name: "Variant=Outline, State=On",
        build: function() {
          return buildToggleComponent("Outline", "On");
        }
      }
    ], 2));
    addSetBlock(interactiveWrap, "Slider", makeComponentSet("Slider", [
      {
        name: "Value=0",
        build: function() {
          return buildSliderComponent(0);
        }
      },
      {
        name: "Value=50",
        build: function() {
          return buildSliderComponent(50);
        }
      },
      {
        name: "Value=100",
        build: function() {
          return buildSliderComponent(100);
        }
      }
    ], 3));
    addSetBlock(interactiveWrap, "Scroll Area", makeComponentSet("Scroll Area", [
      {
        name: "Orientation=Vertical",
        build: function() {
          return buildScrollAreaComponent(true);
        }
      },
      {
        name: "Orientation=Horizontal",
        build: function() {
          return buildScrollAreaComponent(false);
        }
      }
    ], 2));
    addSetBlock(interactiveWrap, "Calendar", makeComponentSet("Calendar", [
      {
        name: "State=Default",
        build: function() {
          return buildCalendarComponent(18);
        }
      },
      {
        name: "State=Unselected",
        build: function() {
          return buildCalendarComponent(null);
        }
      }
    ], 2));
    secInteractive.appendChild(interactiveWrap);
    root.appendChild(secInteractive);
  }

  // src/importer/components/navigation.ts
  function createNavigationComponents(kit) {
    var varMap = kit.varMap;
    var rad = kit.rad;
    var sansFamily = kit.sansFamily;
    var uiMediumFamily = kit.uiMediumFamily;
    var uiMediumStyle = kit.uiMediumStyle;
    function buildBreadcrumbComponent(collapsed) {
      var c = makeComponent("Breadcrumb", "HORIZONTAL", 8);
      c.fills = [];
      c.counterAxisAlignItems = "CENTER";
      c.appendChild(makeTokenText("Home", 13, "Regular", "muted-foreground", varMap, "Link", sansFamily));
      c.appendChild(makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14));
      if (collapsed) {
        c.appendChild(makeIcon("ellipsis", tokenHex("muted-foreground", "#737373"), 16));
      } else {
        c.appendChild(makeTokenText("Library", 13, "Regular", "muted-foreground", varMap, "Link", sansFamily));
      }
      c.appendChild(makeIcon("chevron-right", tokenHex("muted-foreground", "#737373"), 14));
      c.appendChild(makeTokenText("Data", 13, uiMediumStyle, "foreground", varMap, "Page", uiMediumFamily));
      return c;
    }
    function buildPaginationComponent(compact) {
      function pageButton(label, active, icon, iconAfter) {
        var b = makeFrame("Page", "HORIZONTAL", icon ? 6 : 0);
        b.paddingLeft = b.paddingRight = 10;
        b.paddingTop = b.paddingBottom = 6;
        b.primaryAxisAlignItems = "CENTER";
        b.counterAxisAlignItems = "CENTER";
        b.cornerRadius = rad(0.8);
        if (active) {
          b.strokes = tokenPaint("border", varMap);
          b.strokeWeight = 1;
          b.strokeAlign = "INSIDE";
        }
        var iconColor = tokenHex(active ? "foreground" : "muted-foreground", "#737373");
        if (icon && !iconAfter)
          b.appendChild(makeIcon(icon, iconColor, 16));
        if (label)
          b.appendChild(makeTokenText(label, 13, active ? uiMediumStyle : "Regular", active ? "foreground" : "muted-foreground", varMap, "Label", active ? uiMediumFamily : sansFamily));
        if (icon && iconAfter)
          b.appendChild(makeIcon(icon, iconColor, 16));
        return b;
      }
      var c = makeComponent("Pagination", "HORIZONTAL", 4);
      c.fills = [];
      c.counterAxisAlignItems = "CENTER";
      c.appendChild(pageButton("Previous", false, "chevron-left"));
      c.appendChild(pageButton("1", false));
      c.appendChild(pageButton("2", true));
      c.appendChild(pageButton("3", false));
      if (!compact)
        c.appendChild(pageButton("", false, "ellipsis"));
      c.appendChild(pageButton("Next", false, "chevron-right", true));
      return c;
    }
    function buildTabsComponent(variant) {
      var line = variant === "Line";
      var c = makeComponent("Tabs", "VERTICAL", 12);
      c.fills = [];
      c.counterAxisAlignItems = "MIN";
      var list = makeFrame("Tabs List", "HORIZONTAL", line ? 4 : 0);
      list.paddingLeft = list.paddingRight = line ? 0 : 4;
      list.paddingTop = list.paddingBottom = line ? 0 : 4;
      list.cornerRadius = line ? 0 : 999;
      list.fills = line ? [] : tokenPaint("muted", varMap);
      var labels = ["Account", "Password", "Settings"];
      for (var ti = 0;ti < labels.length; ti++) {
        var trigger = makeFrame("Trigger", "HORIZONTAL", 0);
        trigger.paddingLeft = trigger.paddingRight = 14;
        trigger.paddingTop = trigger.paddingBottom = 6;
        trigger.cornerRadius = 999;
        if (!line && ti === 0) {
          trigger.fills = tokenPaint("background", varMap);
          trigger.strokes = tokenPaint("border", varMap);
          trigger.strokeWeight = 1;
          trigger.strokeAlign = "INSIDE";
        } else if (line && ti === 0) {
          trigger.strokes = tokenPaint("foreground", varMap);
          trigger.strokeWeight = 1;
          trigger.strokeAlign = "INSIDE";
          trigger.strokeTopWeight = 0;
          trigger.strokeLeftWeight = 0;
          trigger.strokeRightWeight = 0;
          trigger.strokeBottomWeight = 2;
        }
        trigger.appendChild(makeTokenText(labels[ti], 13, ti === 0 ? uiMediumStyle : "Regular", ti === 0 ? "foreground" : "muted-foreground", varMap, "Label", ti === 0 ? uiMediumFamily : sansFamily));
        list.appendChild(trigger);
      }
      c.appendChild(list);
      var content = makeFrame("Tabs Content", "VERTICAL", 0);
      content.fills = [];
      content.paddingTop = 4;
      content.appendChild(makeTokenText("Tab content goes here.", 13, "Regular", "foreground", varMap, "Body", sansFamily));
      c.appendChild(content);
      return c;
    }
    return {
      buildBreadcrumbComponent,
      buildPaginationComponent,
      buildTabsComponent
    };
  }

  // src/importer/sections/navigation.ts
  function buildNavigationSection(ctx) {
    var root = ctx.root;
    var kit = createUiKit(ctx);
    var addSetBlock = kit.addSetBlock;
    var {
      buildBreadcrumbComponent,
      buildPaginationComponent,
      buildTabsComponent
    } = createNavigationComponents(kit);
    var secNav = makeSectionFrame("Components · Navigation", "Navigation & Disclosure", "Breadcrumbs, pagination, and tabs");
    var navWrap = makeFrame("Components", "VERTICAL", 32);
    navWrap.fills = [];
    addSetBlock(navWrap, "Breadcrumb", makeComponentSet("Breadcrumb", [
      {
        name: "State=Default",
        build: function() {
          return buildBreadcrumbComponent(false);
        }
      },
      {
        name: "State=Collapsed",
        build: function() {
          return buildBreadcrumbComponent(true);
        }
      }
    ], 2));
    addSetBlock(navWrap, "Pagination", makeComponentSet("Pagination", [
      {
        name: "State=Default",
        build: function() {
          return buildPaginationComponent(false);
        }
      },
      {
        name: "State=Compact",
        build: function() {
          return buildPaginationComponent(true);
        }
      }
    ], 2));
    addSetBlock(navWrap, "Tabs", makeComponentSet("Tabs", [
      {
        name: "Variant=Default",
        build: function() {
          return buildTabsComponent("Default");
        }
      },
      {
        name: "Variant=Line",
        build: function() {
          return buildTabsComponent("Line");
        }
      }
    ], 2));
    secNav.appendChild(navWrap);
    root.appendChild(secNav);
  }

  // src/importer/components/overlays.ts
  function createOverlayComponents(kit) {
    var varMap = kit.varMap;
    var rad = kit.rad;
    var sansFamily = kit.sansFamily;
    var uiMediumFamily = kit.uiMediumFamily;
    var uiMediumStyle = kit.uiMediumStyle;
    var shadow = kit.shadow;
    var miniButton = kit.miniButton;
    var avatarCircle = kit.avatarCircle;
    function buildDialogComponent(variant) {
      var destructive = variant === "Destructive";
      var c = makeComponent("Dialog", "VERTICAL", 16, 24, 24);
      c.resize(400, 200);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.cornerRadius = rad(2.6);
      c.fills = tokenPaint("popover", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.effects = makeShadows(shadow, 1.4);
      var topRow = makeFrame("Top", "HORIZONTAL", 0);
      topRow.resize(352, 24);
      topRow.primaryAxisSizingMode = "FIXED";
      topRow.counterAxisSizingMode = "AUTO";
      topRow.counterAxisAlignItems = "CENTER";
      var title = makeTokenText("Dialog Title", 18, uiMediumStyle, destructive ? "destructive" : "popover-foreground", varMap, "Title", uiMediumFamily);
      title.layoutGrow = 1;
      topRow.appendChild(title);
      topRow.appendChild(makeIcon("x", tokenHex("muted-foreground", "#737373"), 16));
      c.appendChild(topRow);
      c.appendChild(makeTokenText("This is a dialog description.", 13, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      c.appendChild(makeTokenText("Dialog content with supporting text.", 13, "Regular", "popover-foreground", varMap, "Body", sansFamily));
      var footer = makeFrame("Footer", "HORIZONTAL", 8);
      footer.resize(352, 1);
      footer.primaryAxisSizingMode = "FIXED";
      footer.counterAxisSizingMode = "AUTO";
      footer.fills = [];
      footer.primaryAxisAlignItems = "MAX";
      footer.counterAxisAlignItems = "CENTER";
      footer.appendChild(miniButton("Cancel", "outline"));
      footer.appendChild(miniButton("Continue", destructive ? "destructive" : "default"));
      c.appendChild(footer);
      return c;
    }
    function buildDropdownComponent(open) {
      function menuItem(label, destructive) {
        var row = makeFrame("Item", "HORIZONTAL", 0);
        row.paddingLeft = row.paddingRight = 10;
        row.paddingTop = row.paddingBottom = 8;
        row.resize(208, 1);
        row.primaryAxisSizingMode = "FIXED";
        row.counterAxisSizingMode = "AUTO";
        row.cornerRadius = rad(1.4);
        row.appendChild(makeTokenText(label, 13, uiMediumStyle, destructive ? "destructive" : "popover-foreground", varMap, "Label", uiMediumFamily));
        return row;
      }
      var c = makeComponent("Dropdown Menu", "VERTICAL", 8);
      c.fills = [];
      c.counterAxisAlignItems = "MIN";
      c.appendChild(miniButton("Options", "outline"));
      if (open) {
        var menu = makeFrame("Menu", "VERTICAL", 2);
        menu.paddingLeft = menu.paddingRight = 6;
        menu.paddingTop = menu.paddingBottom = 6;
        menu.resize(220, 1);
        menu.primaryAxisSizingMode = "AUTO";
        menu.counterAxisSizingMode = "FIXED";
        menu.counterAxisAlignItems = "MIN";
        menu.cornerRadius = rad(2.2);
        menu.fills = tokenPaint("popover", varMap);
        menu.strokes = tokenPaint("border", varMap);
        menu.strokeWeight = 1;
        menu.strokeAlign = "INSIDE";
        menu.effects = makeShadows(shadow, 1);
        menu.appendChild(makeTokenText("My Account", 11, "Regular", "muted-foreground", varMap, "Group Label", sansFamily));
        menu.appendChild(menuItem("Profile", false));
        menu.appendChild(menuItem("Settings", false));
        var divider = makeBox("Divider", 196, 1, tokenPaint("border", varMap));
        divider.layoutAlign = "STRETCH";
        menu.appendChild(divider);
        menu.appendChild(menuItem("Delete", true));
        c.appendChild(menu);
      }
      return c;
    }
    function buildTooltipComponent(withShortcut) {
      var c = makeComponent("Tooltip", "VERTICAL", 4);
      c.fills = [];
      c.counterAxisAlignItems = "CENTER";
      var bubble = makeFrame("Bubble", "HORIZONTAL", 8);
      bubble.paddingLeft = bubble.paddingRight = 12;
      bubble.paddingTop = bubble.paddingBottom = 6;
      bubble.cornerRadius = rad(1.4);
      bubble.fills = tokenPaint("foreground", varMap);
      bubble.counterAxisAlignItems = "CENTER";
      bubble.appendChild(makeTokenText("Tooltip", 12, uiMediumStyle, "background", varMap, "Label", uiMediumFamily));
      if (withShortcut) {
        var kbd = makeFrame("Kbd", "HORIZONTAL", 0);
        kbd.paddingLeft = kbd.paddingRight = 5;
        kbd.paddingTop = kbd.paddingBottom = 1;
        kbd.cornerRadius = rad(0.6);
        kbd.fills = fade(tokenPaint("background", varMap), 0.15);
        kbd.appendChild(makeTokenText("Cmd K", 10, "Regular", "background", varMap, "Shortcut", sansFamily));
        bubble.appendChild(kbd);
      }
      c.appendChild(bubble);
      c.appendChild(makeGlyph("Arrow", "M 0 0 L 10 0 L 5 5 Z", tokenHex("foreground", "#000000"), 10));
      return c;
    }
    function buildPopoverComponent(withForm) {
      var c = makeComponent("Popover", "VERTICAL", 12, 16, 16);
      c.resize(288, 140);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.cornerRadius = rad(2.2);
      c.fills = tokenPaint("popover", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.effects = makeShadows(shadow, 1);
      c.appendChild(makeTokenText("Dimensions", 14, uiMediumStyle, "popover-foreground", varMap, "Title", uiMediumFamily));
      c.appendChild(makeTokenText("Set the dimensions for the layer.", 12, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      if (withForm) {
        var row = makeFrame("Row", "HORIZONTAL", 8);
        row.fills = [];
        row.counterAxisAlignItems = "CENTER";
        var input = makeFrame("Input", "HORIZONTAL", 0, 10);
        input.resize(180, 32);
        input.primaryAxisSizingMode = "FIXED";
        input.counterAxisSizingMode = "FIXED";
        input.paddingTop = input.paddingBottom = 0;
        input.counterAxisAlignItems = "CENTER";
        input.cornerRadius = rad(2.2);
        input.fills = fade(tokenPaint("input", varMap), 0.5);
        input.appendChild(makeTokenText("100%", 12, "Regular", "foreground", varMap, "Value", sansFamily));
        row.appendChild(input);
        row.appendChild(miniButton("Set", "default"));
        c.appendChild(row);
      }
      return c;
    }
    function buildHoverCardComponent(compact) {
      var c = makeComponent("Hover Card", "VERTICAL", 10, 16, 16);
      c.resize(288, 140);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.cornerRadius = rad(2.2);
      c.fills = tokenPaint("popover", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.effects = makeShadows(shadow, 1);
      var header = makeFrame("Header", "HORIZONTAL", 10);
      header.fills = [];
      header.counterAxisAlignItems = "CENTER";
      header.appendChild(avatarCircle(40, "IR", 14));
      var names = makeFrame("Names", "VERTICAL", 2);
      names.fills = [];
      names.appendChild(makeTokenText("Iroha Studio", 14, uiMediumStyle, "popover-foreground", varMap, "Name", uiMediumFamily));
      names.appendChild(makeTokenText("@iroha", 12, "Regular", "muted-foreground", varMap, "Handle", sansFamily));
      header.appendChild(names);
      c.appendChild(header);
      if (!compact) {
        c.appendChild(makeTokenText("Design tokens, components, and themes for modern product teams.", 12, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      }
      return c;
    }
    function buildSheetComponent(side) {
      var c = makeComponent("Sheet", "VERTICAL", 16, 24, 24);
      c.resize(320, 400);
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.counterAxisAlignItems = "MIN";
      c.fills = tokenPaint("popover", varMap);
      c.strokes = tokenPaint("border", varMap);
      c.strokeWeight = 1;
      c.strokeAlign = "INSIDE";
      c.strokeTopWeight = 0;
      c.strokeBottomWeight = 0;
      c.strokeLeftWeight = side === "Right" ? 1 : 0;
      c.strokeRightWeight = side === "Left" ? 1 : 0;
      c.clipsContent = true;
      var topRow = makeFrame("Top", "HORIZONTAL", 0);
      topRow.resize(272, 24);
      topRow.primaryAxisSizingMode = "FIXED";
      topRow.counterAxisSizingMode = "AUTO";
      topRow.counterAxisAlignItems = "CENTER";
      var title = makeTokenText("Sheet Title", 16, uiMediumStyle, "popover-foreground", varMap, "Title", uiMediumFamily);
      title.layoutGrow = 1;
      topRow.appendChild(title);
      topRow.appendChild(makeIcon("x", tokenHex("muted-foreground", "#737373"), 16));
      c.appendChild(topRow);
      c.appendChild(makeTokenText("This is a sheet description.", 13, "Regular", "muted-foreground", varMap, "Description", sansFamily));
      var divider = makeBox("Divider", 272, 1, tokenPaint("border", varMap));
      divider.layoutAlign = "STRETCH";
      c.appendChild(divider);
      c.appendChild(makeTokenText("Sheet content with supporting text and actions.", 13, "Regular", "popover-foreground", varMap, "Body", sansFamily));
      c.appendChild(miniButton("Continue", "default"));
      return c;
    }
    return {
      buildDialogComponent,
      buildDropdownComponent,
      buildTooltipComponent,
      buildPopoverComponent,
      buildHoverCardComponent,
      buildSheetComponent
    };
  }

  // src/importer/sections/overlays.ts
  function buildOverlaysSection(ctx) {
    var root = ctx.root;
    var kit = createUiKit(ctx);
    var addSetBlock = kit.addSetBlock;
    var {
      buildDialogComponent,
      buildDropdownComponent,
      buildTooltipComponent,
      buildPopoverComponent,
      buildHoverCardComponent,
      buildSheetComponent
    } = createOverlayComponents(kit);
    var secOverlay = makeSectionFrame("Components · Overlays", "Overlays", "Dialogs, sheets, menus, popovers, hover cards, and tooltips");
    var overlayWrap = makeFrame("Components", "VERTICAL", 32);
    overlayWrap.fills = [];
    addSetBlock(overlayWrap, "Dialog", makeComponentSet("Dialog", [
      {
        name: "Variant=Default",
        build: function() {
          return buildDialogComponent("Default");
        }
      },
      {
        name: "Variant=Destructive",
        build: function() {
          return buildDialogComponent("Destructive");
        }
      }
    ], 2));
    addSetBlock(overlayWrap, "Sheet", makeComponentSet("Sheet", [
      {
        name: "Side=Right",
        build: function() {
          return buildSheetComponent("Right");
        }
      },
      {
        name: "Side=Left",
        build: function() {
          return buildSheetComponent("Left");
        }
      }
    ], 2));
    addSetBlock(overlayWrap, "Dropdown Menu", makeComponentSet("Dropdown Menu", [
      {
        name: "State=Closed",
        build: function() {
          return buildDropdownComponent(false);
        }
      },
      {
        name: "State=Open",
        build: function() {
          return buildDropdownComponent(true);
        }
      }
    ], 2));
    addSetBlock(overlayWrap, "Popover", makeComponentSet("Popover", [
      {
        name: "Variant=Default",
        build: function() {
          return buildPopoverComponent(false);
        }
      },
      {
        name: "Variant=Form",
        build: function() {
          return buildPopoverComponent(true);
        }
      }
    ], 2));
    addSetBlock(overlayWrap, "Hover Card", makeComponentSet("Hover Card", [
      {
        name: "State=Default",
        build: function() {
          return buildHoverCardComponent(false);
        }
      },
      {
        name: "State=Compact",
        build: function() {
          return buildHoverCardComponent(true);
        }
      }
    ], 2));
    addSetBlock(overlayWrap, "Tooltip", makeComponentSet("Tooltip", [
      {
        name: "Variant=Default",
        build: function() {
          return buildTooltipComponent(false);
        }
      },
      {
        name: "Variant=Shortcut",
        build: function() {
          return buildTooltipComponent(true);
        }
      }
    ], 2));
    secOverlay.appendChild(overlayWrap);
    root.appendChild(secOverlay);
  }

  // src/constants.ts
  var TAILWIND_SHADES = [
    "50",
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
    "950"
  ];
  var TAILWIND_COLORS = [
    {
      name: "slate",
      shades: [
        "#f8fafc",
        "#f1f5f9",
        "#e2e8f0",
        "#cad5e2",
        "#90a1b9",
        "#62748e",
        "#45556c",
        "#314158",
        "#1d293d",
        "#0f172b",
        "#020618"
      ]
    },
    {
      name: "gray",
      shades: [
        "#f9fafb",
        "#f3f4f6",
        "#e5e7eb",
        "#d1d5dc",
        "#99a1af",
        "#6a7282",
        "#4a5565",
        "#364153",
        "#1e2939",
        "#101828",
        "#030712"
      ]
    },
    {
      name: "zinc",
      shades: [
        "#fafafa",
        "#f4f4f5",
        "#e4e4e7",
        "#d4d4d8",
        "#9f9fa9",
        "#71717b",
        "#52525c",
        "#3f3f46",
        "#27272a",
        "#18181b",
        "#09090b"
      ]
    },
    {
      name: "neutral",
      shades: [
        "#fafafa",
        "#f5f5f5",
        "#e5e5e5",
        "#d4d4d4",
        "#a1a1a1",
        "#737373",
        "#525252",
        "#404040",
        "#262626",
        "#171717",
        "#0a0a0a"
      ]
    },
    {
      name: "stone",
      shades: [
        "#fafaf9",
        "#f5f5f4",
        "#e7e5e4",
        "#d6d3d1",
        "#a6a09b",
        "#79716b",
        "#57534d",
        "#44403b",
        "#292524",
        "#1c1917",
        "#0c0a09"
      ]
    },
    {
      name: "mauve",
      shades: [
        "#fafafa",
        "#f3f1f3",
        "#e7e4e7",
        "#d7d0d7",
        "#a89ea9",
        "#79697b",
        "#594c5b",
        "#463947",
        "#2a212c",
        "#1d161e",
        "#0c090c"
      ]
    },
    {
      name: "olive",
      shades: [
        "#fbfbf9",
        "#f4f4f0",
        "#e8e8e3",
        "#d8d8d0",
        "#abab9c",
        "#7c7c67",
        "#5b5b4b",
        "#474739",
        "#2b2b22",
        "#1d1d16",
        "#0c0c09"
      ]
    },
    {
      name: "mist",
      shades: [
        "#f9fbfb",
        "#f1f3f3",
        "#e3e7e8",
        "#d0d6d8",
        "#9ca8ab",
        "#67787c",
        "#4b585b",
        "#394447",
        "#22292b",
        "#161b1d",
        "#090b0c"
      ]
    },
    {
      name: "taupe",
      shades: [
        "#fbfaf9",
        "#f3f1f1",
        "#e8e4e3",
        "#d8d2d0",
        "#aba09c",
        "#7c6d67",
        "#5b4f4b",
        "#473c39",
        "#2b2422",
        "#1d1816",
        "#0c0a09"
      ]
    },
    {
      name: "red",
      shades: [
        "#fef2f2",
        "#ffe2e2",
        "#ffc9c9",
        "#ffa2a2",
        "#ff6467",
        "#fb2c36",
        "#e7000b",
        "#c10007",
        "#9f0712",
        "#82181a",
        "#460809"
      ]
    },
    {
      name: "orange",
      shades: [
        "#fff7ed",
        "#ffedd4",
        "#ffd6a7",
        "#ffb86a",
        "#ff8904",
        "#ff6900",
        "#f54900",
        "#ca3500",
        "#9f2d00",
        "#7e2a0c",
        "#441306"
      ]
    },
    {
      name: "amber",
      shades: [
        "#fffbeb",
        "#fef3c6",
        "#fee685",
        "#ffd230",
        "#ffb900",
        "#fe9a00",
        "#e17100",
        "#bb4d00",
        "#973c00",
        "#7b3306",
        "#461901"
      ]
    },
    {
      name: "yellow",
      shades: [
        "#fefce8",
        "#fef9c2",
        "#fff085",
        "#ffdf20",
        "#fdc700",
        "#f0b100",
        "#d08700",
        "#a65f00",
        "#894b00",
        "#733e0a",
        "#432004"
      ]
    },
    {
      name: "lime",
      shades: [
        "#f7fee7",
        "#ecfcca",
        "#d8f999",
        "#bbf451",
        "#9ae600",
        "#7ccf00",
        "#5ea500",
        "#497d00",
        "#3c6300",
        "#35530e",
        "#192e03"
      ]
    },
    {
      name: "green",
      shades: [
        "#f0fdf4",
        "#dcfce7",
        "#b9f8cf",
        "#7bf1a8",
        "#05df72",
        "#00c950",
        "#00a63e",
        "#008236",
        "#016630",
        "#0d542b",
        "#032e15"
      ]
    },
    {
      name: "emerald",
      shades: [
        "#ecfdf5",
        "#d0fae5",
        "#a4f4cf",
        "#5ee9b5",
        "#00d492",
        "#00bc7d",
        "#009966",
        "#007a55",
        "#006045",
        "#004f3b",
        "#002c22"
      ]
    },
    {
      name: "teal",
      shades: [
        "#f0fdfa",
        "#cbfbf1",
        "#96f7e4",
        "#46ecd5",
        "#00d5be",
        "#00bba7",
        "#009689",
        "#00786f",
        "#005f5a",
        "#0b4f4a",
        "#022f2e"
      ]
    },
    {
      name: "cyan",
      shades: [
        "#ecfeff",
        "#cefafe",
        "#a2f4fd",
        "#53eafd",
        "#00d3f2",
        "#00b8db",
        "#0092b8",
        "#007595",
        "#005f78",
        "#104e64",
        "#053345"
      ]
    },
    {
      name: "sky",
      shades: [
        "#f0f9ff",
        "#dff2fe",
        "#b8e6fe",
        "#74d4ff",
        "#00bcff",
        "#00a6f4",
        "#0084d1",
        "#0069a8",
        "#00598a",
        "#024a70",
        "#052f4a"
      ]
    },
    {
      name: "blue",
      shades: [
        "#eff6ff",
        "#dbeafe",
        "#bedbff",
        "#8ec5ff",
        "#51a2ff",
        "#2b7fff",
        "#155dfc",
        "#1447e6",
        "#193cb8",
        "#1c398e",
        "#162456"
      ]
    },
    {
      name: "indigo",
      shades: [
        "#eef2ff",
        "#e0e7ff",
        "#c6d2ff",
        "#a3b3ff",
        "#7c86ff",
        "#615fff",
        "#4f39f6",
        "#432dd7",
        "#372aac",
        "#312c85",
        "#1e1a4d"
      ]
    },
    {
      name: "violet",
      shades: [
        "#f5f3ff",
        "#ede9fe",
        "#ddd6ff",
        "#c4b4ff",
        "#a684ff",
        "#8e51ff",
        "#7f22fe",
        "#7008e7",
        "#5d0ec0",
        "#4d179a",
        "#2f0d68"
      ]
    },
    {
      name: "purple",
      shades: [
        "#faf5ff",
        "#f3e8ff",
        "#e9d4ff",
        "#dab2ff",
        "#c27aff",
        "#ad46ff",
        "#9810fa",
        "#8200db",
        "#6e11b0",
        "#59168b",
        "#3c0366"
      ]
    },
    {
      name: "fuchsia",
      shades: [
        "#fdf4ff",
        "#fae8ff",
        "#f6cfff",
        "#f4a8ff",
        "#ed6aff",
        "#e12afb",
        "#c800de",
        "#a800b7",
        "#8a0194",
        "#721378",
        "#4b004f"
      ]
    },
    {
      name: "pink",
      shades: [
        "#fdf2f8",
        "#fce7f3",
        "#fccee8",
        "#fda5d5",
        "#fb64b6",
        "#f6339a",
        "#e60076",
        "#c6005c",
        "#a3004c",
        "#861043",
        "#510424"
      ]
    },
    {
      name: "rose",
      shades: [
        "#fff1f2",
        "#ffe4e6",
        "#ffccd3",
        "#ffa1ad",
        "#ff637e",
        "#ff2056",
        "#ec003f",
        "#c70036",
        "#a50036",
        "#8b0836",
        "#4d0218"
      ]
    }
  ];
  var TAILWIND_SPACING = [
    { name: "0", px: 0 },
    { name: "px", px: 1 },
    { name: "0.5", px: 2 },
    { name: "1", px: 4 },
    { name: "1.5", px: 6 },
    { name: "2", px: 8 },
    { name: "2.5", px: 10 },
    { name: "3", px: 12 },
    { name: "3.5", px: 14 },
    { name: "4", px: 16 },
    { name: "5", px: 20 },
    { name: "6", px: 24 },
    { name: "7", px: 28 },
    { name: "8", px: 32 },
    { name: "9", px: 36 },
    { name: "10", px: 40 },
    { name: "11", px: 44 },
    { name: "12", px: 48 },
    { name: "14", px: 56 },
    { name: "16", px: 64 },
    { name: "20", px: 80 },
    { name: "24", px: 96 },
    { name: "28", px: 112 },
    { name: "32", px: 128 },
    { name: "36", px: 144 },
    { name: "40", px: 160 },
    { name: "44", px: 176 },
    { name: "48", px: 192 },
    { name: "52", px: 208 },
    { name: "56", px: 224 },
    { name: "60", px: 240 },
    { name: "64", px: 256 },
    { name: "72", px: 288 },
    { name: "80", px: 320 },
    { name: "96", px: 384 }
  ];
  function tailwindVariableName(name) {
    return (name || "unnamed").replace(/[^a-zA-Z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  }

  // src/importer/sections/tailwind.ts
  function buildTailwindColorsSection(ctx) {
    var root = ctx.root;
    var varMap = ctx.varMap;
    var twColorCollection = figma.variables.createVariableCollection("Tailwind Colors");
    var twColorModeId = twColorCollection.modes[0].modeId;
    twColorCollection.renameMode(twColorModeId, "Light");
    var twColorVars = {};
    for (var twFamily of TAILWIND_COLORS) {
      for (var twShadeIndex = 0;twShadeIndex < TAILWIND_SHADES.length; twShadeIndex++) {
        var twShadeName = twFamily.name + "/" + TAILWIND_SHADES[twShadeIndex];
        var twVariableName = tailwindVariableName(twFamily.name + "-" + TAILWIND_SHADES[twShadeIndex]);
        var twShadeVar = figma.variables.createVariable(twVariableName, twColorCollection, "COLOR");
        twShadeVar.setValueForMode(twColorModeId, parseColor(twFamily.shades[twShadeIndex]));
        var twShadeStyle = figma.createPaintStyle();
        twShadeStyle.name = "Tailwind/" + twShadeName;
        twShadeStyle.paints = [
          figma.variables.setBoundVariableForPaint({ type: "SOLID", color: hexToRgb(twFamily.shades[twShadeIndex]) }, "color", twShadeVar)
        ];
        twColorVars[twShadeName] = twShadeVar;
      }
    }
    var twWhiteVar = figma.variables.createVariable("white", twColorCollection, "COLOR");
    twWhiteVar.setValueForMode(twColorModeId, parseColor("#FFFFFF"));
    var twWhiteStyle = figma.createPaintStyle();
    twWhiteStyle.name = "Tailwind/white";
    twWhiteStyle.paints = [
      figma.variables.setBoundVariableForPaint({ type: "SOLID", color: hexToRgb("#FFFFFF") }, "color", twWhiteVar)
    ];
    var twBlackVar = figma.variables.createVariable("black", twColorCollection, "COLOR");
    twBlackVar.setValueForMode(twColorModeId, parseColor("#000000"));
    var twBlackStyle = figma.createPaintStyle();
    twBlackStyle.name = "Tailwind/black";
    twBlackStyle.paints = [
      figma.variables.setBoundVariableForPaint({ type: "SOLID", color: hexToRgb("#000000") }, "color", twBlackVar)
    ];
    var frameTailwind = makeSectionFrame("Tailwind Colors", "Tailwind Colors", "Tailwind v4 primitive palette · " + TAILWIND_COLORS.length + " families × " + TAILWIND_SHADES.length + " shades · bound to the Tailwind Colors variables");
    var twFamilies = makeFrame("Palette", "VERTICAL", 16);
    twFamilies.fills = [];
    function addTailwindSwatch(rowNode, name, hex, variable) {
      var swatch = makeFrame(name, "VERTICAL", 4);
      swatch.fills = [];
      swatch.resize(60, 1);
      swatch.primaryAxisSizingMode = "AUTO";
      swatch.counterAxisSizingMode = "FIXED";
      swatch.counterAxisAlignItems = "MIN";
      var chip = figma.createRectangle();
      chip.name = name + " · " + hex.toUpperCase();
      chip.resize(60, 40);
      chip.cornerRadius = 6;
      chip.fills = [
        figma.variables.setBoundVariableForPaint({ type: "SOLID", color: hexToRgb(hex) }, "color", variable)
      ];
      chip.strokes = tokenPaint("border", varMap);
      chip.strokeWeight = 1;
      chip.strokeAlign = "INSIDE";
      swatch.appendChild(chip);
      var labels = makeFrame("Label", "VERTICAL", 0);
      labels.fills = [];
      labels.appendChild(makeText(name.split("/")[1] || name, 9, "Medium", "#1A1A1A", "Shade", "Source Code Pro"));
      labels.appendChild(makeText(hex.toUpperCase(), 8, "Regular", "#7A7A7A", "Hex", "Source Code Pro"));
      swatch.appendChild(labels);
      rowNode.appendChild(swatch);
    }
    for (var twFam of TAILWIND_COLORS) {
      var twFamilyBlock = makeFrame(twFam.name, "VERTICAL", 6);
      twFamilyBlock.fills = [];
      twFamilyBlock.appendChild(makeText(twFam.name, 12, "Medium", "#1A1A1A", "Family", "Source Code Pro"));
      var twShadeRow = makeFrame("Shades", "HORIZONTAL", 6);
      twShadeRow.fills = [];
      for (var twSi = 0;twSi < TAILWIND_SHADES.length; twSi++) {
        var twKey = twFam.name + "/" + TAILWIND_SHADES[twSi];
        addTailwindSwatch(twShadeRow, twKey, twFam.shades[twSi], twColorVars[twKey]);
      }
      twFamilyBlock.appendChild(twShadeRow);
      twFamilies.appendChild(twFamilyBlock);
    }
    var twBaseBlock = makeFrame("base", "VERTICAL", 6);
    twBaseBlock.fills = [];
    twBaseBlock.appendChild(makeText("base", 12, "Medium", "#1A1A1A", "Family", "Source Code Pro"));
    var twBaseRow = makeFrame("Shades", "HORIZONTAL", 6);
    twBaseRow.fills = [];
    addTailwindSwatch(twBaseRow, "white", "#FFFFFF", twWhiteVar);
    addTailwindSwatch(twBaseRow, "black", "#000000", twBlackVar);
    twBaseBlock.appendChild(twBaseRow);
    twFamilies.appendChild(twBaseBlock);
    frameTailwind.appendChild(twFamilies);
    root.appendChild(frameTailwind);
  }
  function buildTailwindSpacingSection(ctx) {
    var root = ctx.root;
    var varMap = ctx.varMap;
    var twSpacingCollection = figma.variables.createVariableCollection("Tailwind Spacing");
    var twSpacingModeId = twSpacingCollection.modes[0].modeId;
    twSpacingCollection.renameMode(twSpacingModeId, "Light");
    var twSpacingVars = {};
    for (var twSpace of TAILWIND_SPACING) {
      var twVariableName = tailwindVariableName("spacing-" + twSpace.name);
      var twSpaceVar = figma.variables.createVariable(twVariableName, twSpacingCollection, "FLOAT");
      twSpaceVar.setValueForMode(twSpacingModeId, twSpace.px);
      try {
        twSpaceVar.scopes = ["WIDTH_HEIGHT", "GAP"];
      } catch (e) {}
      twSpacingVars[twSpace.name] = twSpaceVar;
    }
    var frameSpacing = makeSectionFrame("Tailwind Spacing", "Spacing", "Tailwind spacing scale · 4px base · bound to the Tailwind Spacing variables");
    var twSpaceList = makeFrame("Scale", "VERTICAL", 8);
    twSpaceList.fills = [];
    for (var twStep of TAILWIND_SPACING) {
      var twStepRow = makeFrame("spacing/" + twStep.name, "HORIZONTAL", 12);
      twStepRow.fills = [];
      twStepRow.counterAxisAlignItems = "CENTER";
      var twStepKey = makeText(twStep.name, 10, "Medium", "#1A1A1A", "Name", "Source Code Pro");
      twStepKey.textAutoResize = "HEIGHT";
      twStepKey.resize(56, 14);
      twStepRow.appendChild(twStepKey);
      var twStepBar = makeBox("Bar", Math.max(twStep.px, 1), 12, tokenPaint("primary", varMap), 3);
      try {
        twStepBar.setBoundVariable("width", twSpacingVars[twStep.name]);
      } catch (e) {}
      twStepRow.appendChild(twStepBar);
      var twStepValue = makeText(twStep.px + " px", 10, "Regular", "#7A7A7A", "Value", "Source Code Pro");
      twStepValue.textAutoResize = "HEIGHT";
      twStepValue.resize(64, 14);
      twStepRow.appendChild(twStepValue);
      twSpaceList.appendChild(twStepRow);
    }
    frameSpacing.appendChild(twSpaceList);
    root.appendChild(frameSpacing);
  }

  // src/importer/sections/tokens.ts
  function buildCoverSection(ctx) {
    var tokenNames = ctx.tokenNames;
    var typography = ctx.typography;
    var radiusPx = ctx.radiusPx;
    var shadow = ctx.shadow;
    var projectName = ctx.projectName;
    var projectDescription = ctx.projectDescription;
    var root = ctx.root;
    var varMap = ctx.varMap;
    var sansFamily = ctx.sansFamily;
    var sansSemiboldFamily = ctx.sansSemiboldFamily;
    var sansSemiboldStyle = ctx.sansSemiboldStyle;
    var rad = ctx.rad;
    {
      let coverStat = function(label, value) {
        var card = makeFrame("Stat · " + label, "VERTICAL", 4, 16, 14);
        card.resize(223, 1);
        card.primaryAxisSizingMode = "AUTO";
        card.counterAxisSizingMode = "FIXED";
        card.counterAxisAlignItems = "MIN";
        card.cornerRadius = rad(1.8);
        card.fills = tokenPaint("muted", varMap);
        card.appendChild(makeTokenText(label, 10, "Medium", "muted-foreground", varMap, "Label", sansFamily));
        card.appendChild(makeTokenText(value, 16, sansSemiboldStyle, "foreground", varMap, "Value", sansSemiboldFamily));
        return card;
      };
      var cover = makeFrame("Cover", "VERTICAL", 20, 48);
      cover.resize(1024, 1);
      cover.primaryAxisSizingMode = "AUTO";
      cover.counterAxisSizingMode = "FIXED";
      cover.counterAxisAlignItems = "MIN";
      cover.fills = tokenPaint("card", varMap);
      cover.strokes = tokenPaint("border", varMap);
      cover.strokeWeight = 1;
      cover.strokeAlign = "INSIDE";
      cover.cornerRadius = Math.max(radiusPx * 2.6, 12);
      var eyebrow = makeTokenText("DESIGN SYSTEM", 10, "Medium", "muted-foreground", varMap, "Eyebrow", sansFamily);
      eyebrow.letterSpacing = { unit: "PIXELS", value: 1.6 };
      cover.appendChild(eyebrow);
      cover.appendChild(makeWrappedText(projectName, 40, sansSemiboldStyle, "foreground", varMap, 928, "Title", sansSemiboldFamily));
      if (projectDescription) {
        cover.appendChild(makeWrappedText(projectDescription, 14, "Regular", "muted-foreground", varMap, 720, "Description", sansFamily));
      }
      var paletteStrip = makeFrame("Palette", "HORIZONTAL", 4);
      paletteStrip.fills = [];
      for (var pName of tokenNames) {
        var chip = figma.createRectangle();
        chip.name = pName;
        chip.resize(24, 24);
        chip.cornerRadius = 6;
        chip.fills = tokenPaint(pName, varMap);
        chip.strokes = tokenPaint("border", varMap);
        chip.strokeWeight = 1;
        chip.strokeAlign = "INSIDE";
        paletteStrip.appendChild(chip);
      }
      cover.appendChild(paletteStrip);
      var statRow = makeFrame("Summary", "HORIZONTAL", 12);
      statRow.fills = [];
      var families = [];
      if (typography.sans)
        families.push("Sans");
      if (typography.serif)
        families.push("Serif");
      if (typography.mono)
        families.push("Mono");
      statRow.appendChild(coverStat("COLORS", tokenNames.length + " tokens"));
      statRow.appendChild(coverStat("TYPOGRAPHY", families.length ? families.join(" · ") : "Inter"));
      statRow.appendChild(coverStat("RADIUS", String(Number(radiusPx.toFixed(2))) + " px"));
      statRow.appendChild(coverStat("ELEVATION", shadow ? "4 shadow tiers" : "No shadow"));
      cover.appendChild(statRow);
      root.appendChild(cover);
    }
  }
  function buildColorsSection(ctx) {
    var tokens = ctx.tokens;
    var tokenNames = ctx.tokenNames;
    var root = ctx.root;
    var varMap = ctx.varMap;
    var frameColors = makeSectionFrame("Colors", "Colors", "Shadcn color tokens · bound to the Design Tokens variables");
    var colorGrid = makeFrame("Tokens", "VERTICAL", 12);
    var PER_ROW = 3;
    for (var i = 0;i < tokenNames.length; i += PER_ROW) {
      var row = makeFrame("Row", "HORIZONTAL", 12);
      for (var j = i;j < Math.min(i + PER_ROW, tokenNames.length); j++) {
        var name3 = tokenNames[j];
        var entry3 = tokens[name3];
        var card = makeFrame("Token · " + name3, "VERTICAL", 8);
        card.resize(180, 116);
        card.primaryAxisSizingMode = "FIXED";
        card.counterAxisSizingMode = "FIXED";
        var box = figma.createRectangle();
        box.name = "Color";
        box.resize(180, 56);
        box.cornerRadius = 10;
        box.fills = tokenPaint(name3, varMap);
        card.appendChild(box);
        var labels = makeFrame("Labels", "VERTICAL", 2);
        labels.fills = [];
        labels.appendChild(makeText(name3, 11, "Medium", "#1A1A1A", "Name", "Source Code Pro"));
        labels.appendChild(makeText(entry3.light.toUpperCase(), 9, "Regular", "#7A7A7A", "Values", "Source Code Pro"));
        card.appendChild(labels);
        row.appendChild(card);
      }
      colorGrid.appendChild(row);
    }
    frameColors.appendChild(colorGrid);
    root.appendChild(frameColors);
  }
  async function buildTypographySection(ctx) {
    var root = ctx.root;
    var typeStyleMap = ctx.typeStyleMap;
    var sansFamily = ctx.sansFamily;
    var sansSemiboldFamily = ctx.sansSemiboldFamily;
    var sansSemiboldStyle = ctx.sansSemiboldStyle;
    var serifFont = ctx.serifFont;
    var monoFont = ctx.monoFont;
    var typeStyleMap = {};
    var frameTypo = null;
    {
      var styles = [
        {
          key: "heading",
          label: "Heading",
          family: sansSemiboldFamily,
          style: sansSemiboldStyle,
          size: 24,
          lh: 32
        },
        {
          key: "body",
          label: "Body",
          family: sansFamily,
          style: "Regular",
          size: 14,
          lh: 20
        }
      ];
      if (serifFont) {
        styles.push({
          key: "serif",
          label: "Serif",
          family: serifFont.family,
          style: serifFont.style,
          size: 16,
          lh: 24
        });
      }
      if (monoFont) {
        styles.push({
          key: "mono",
          label: "Mono",
          family: monoFont.family,
          style: monoFont.style,
          size: 13,
          lh: 20
        });
      }
      frameTypo = makeSectionFrame("Typography", "Typography", "Text styles generated from the design's font families");
      var typoList = makeFrame("Styles", "VERTICAL", 24);
      var localStyles = await figma.getLocalTextStylesAsync();
      for (var st of styles) {
        var existing = localStyles.find((s) => s.name === st.label);
        var ts = existing || figma.createTextStyle();
        ts.name = st.label;
        ts.fontName = { family: st.family, style: st.style };
        ts.fontSize = st.size;
        ts.lineHeight = { unit: "PIXELS", value: st.lh };
        typeStyleMap[st.key] = ts.id;
        var tRow = makeFrame("Type · " + st.label, "VERTICAL", 6);
        tRow.fills = [];
        var preview = figma.createText();
        preview.name = "Preview";
        preview.fontName = { family: st.family, style: st.style };
        preview.fontSize = st.size;
        preview.characters = "The quick brown fox jumps over the lazy dog";
        preview.fills = solid("#1A1A1A");
        try {
          await preview.setTextStyleIdAsync(ts.id);
        } catch (e) {}
        tRow.appendChild(preview);
        tRow.appendChild(makeText(st.label + "  ·  " + st.family + " " + st.style + "  ·  " + st.size + "/" + st.lh, 11, "Regular", "#7A7A7A", "Meta", "Source Code Pro"));
        typoList.appendChild(tRow);
      }
      frameTypo.appendChild(typoList);
      root.appendChild(frameTypo);
    }
  }
  function buildCornerSection(ctx) {
    var radiusPx = ctx.radiusPx;
    var root = ctx.root;
    var varMap = ctx.varMap;
    var collection = ctx.collection;
    var lightModeId = ctx.lightModeId;
    var frameCorner = makeSectionFrame("Corner", "Corner", "Base radius of the design — rounded utilities derive from this value");
    try {
      var rVar = figma.variables.createVariable("radius", collection, "FLOAT");
      rVar.setValueForMode(lightModeId, radiusPx);
    } catch (e) {}
    var cornerRow = makeFrame("Corners", "HORIZONTAL", 24);
    cornerRow.counterAxisAlignItems = "MIN";
    var CORNER_TIERS = [
      { name: "sm", factor: 0.5 },
      { name: "md", factor: 1 },
      { name: "lg", factor: 1.5 },
      { name: "xl", factor: 2 }
    ];
    for (var tier of CORNER_TIERS) {
      var r = Math.round(radiusPx * tier.factor);
      var crGroup = makeFrame("Corner · " + tier.name, "VERTICAL", 10);
      crGroup.fills = [];
      var crBox = figma.createRectangle();
      crBox.name = "Preview";
      crBox.resize(80, 80);
      crBox.fills = tokenPaint("primary", varMap);
      crBox.cornerRadius = r;
      crGroup.appendChild(crBox);
      var crLabel = makeFrame("Label", "VERTICAL", 2);
      crLabel.fills = [];
      crLabel.appendChild(makeText(tier.name, 12, "Medium", "#1A1A1A", "Name"));
      crLabel.appendChild(makeText(r + "px", 11, "Regular", "#7A7A7A", "Value", "Source Code Pro"));
      crGroup.appendChild(crLabel);
      cornerRow.appendChild(crGroup);
    }
    frameCorner.appendChild(cornerRow);
    root.appendChild(frameCorner);
  }
  function buildShadowSection(ctx) {
    var shadow = ctx.shadow;
    var root = ctx.root;
    if (shadow) {
      var SHADOW_TIERS = [
        { name: "sm", factor: 0.5 },
        { name: "md", factor: 1 },
        { name: "lg", factor: 1.5 },
        { name: "xl", factor: 2 }
      ];
      for (var tier2 of SHADOW_TIERS) {
        try {
          var es = figma.createEffectStyle();
          es.name = "Shadow/" + tier2.name;
          es.effects = makeShadows(shadow, tier2.factor);
        } catch (e) {}
      }
      var frameShadow = makeSectionFrame("Shadow", "Shadow", "Elevation tiers derived from the design's shadow config");
      var shadowRow = makeFrame("Shadows", "HORIZONTAL", 32);
      for (var tier3 of SHADOW_TIERS) {
        var shGroup = makeFrame("Shadow · " + tier3.name, "VERTICAL", 12);
        var shBox = figma.createRectangle();
        shBox.name = "Preview";
        shBox.resize(80, 80);
        shBox.cornerRadius = 12;
        shBox.fills = solid("#FFFFFF");
        shBox.effects = makeShadows(shadow, tier3.factor);
        shGroup.appendChild(shBox);
        var shLabel = makeFrame("Label", "VERTICAL", 2);
        shLabel.fills = [];
        shLabel.appendChild(makeText(tier3.name, 12, "Medium", "#1A1A1A", "Name"));
        shLabel.appendChild(makeText("x" + tier3.factor, 11, "Regular", "#7A7A7A", "Value", "Source Code Pro"));
        shGroup.appendChild(shLabel);
        shadowRow.appendChild(shGroup);
      }
      frameShadow.appendChild(shadowRow);
      root.appendChild(frameShadow);
    }
  }

  // src/importer/import-tokens.ts
  async function importTokens(t) {
    var tokens = t.tokens || {};
    var tokenNames = Object.keys(tokens);
    if (!tokenNames.length) {
      throw new Error("No tokens found in the manifest.");
    }
    var typography = t.typography || {
      sans: null,
      serif: null,
      mono: null
    };
    var radiusRem = typeof t.radius === "number" ? t.radius : 0.625;
    var radiusPx = Math.max(0, radiusRem * 16);
    var shadow = t.shadow || null;
    var docs = t.docs && Array.isArray(t.docs.pages) ? t.docs.pages : [];
    var hasDocs = false;
    await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    await figma.loadFontAsync({ family: "Inter", style: "Medium" });
    await figma.loadFontAsync({ family: "Inter", style: "Bold" });
    try {
      await figma.loadFontAsync({ family: "Source Code Pro", style: "Regular" });
    } catch (e) {}
    try {
      await figma.loadFontAsync({ family: "Source Code Pro", style: "Medium" });
    } catch (e) {}
    var sansFont = await loadFigmaFont(typography.sans || "Inter", "Regular");
    var sansFamily = sansFont ? sansFont.family : "Inter";
    var sansLoaded = await loadFigmaFont(typography.sans || "Inter", "SemiBold");
    var sansSemiboldFamily = sansLoaded ? sansLoaded.family : sansFamily;
    var sansSemiboldStyle = sansLoaded ? sansLoaded.style : "Regular";
    var sansMediumFont = await loadFigmaFont(typography.sans || "Inter", "Medium");
    var sansMediumFamily = sansMediumFont ? sansMediumFont.family : sansFamily;
    var sansMediumStyle = sansMediumFont ? sansMediumFont.style : "Regular";
    var serifFont = typography.serif ? await loadFigmaFont(typography.serif, "Regular") : null;
    var monoFont = typography.mono ? await loadFigmaFont(typography.mono, "Regular") : null;
    var projectName = (t.name || "Iroha Design System").trim() || "Iroha Design System";
    var projectDescription = (t.description || "").trim();
    var root = makeFrame(projectName + " · Documentation", "VERTICAL", 48);
    root.paddingLeft = root.paddingRight = root.paddingTop = root.paddingBottom = 48;
    root.fills = solid("#F8FAFC");
    root.cornerRadius = 32;
    root.x = 0;
    root.y = 0;
    figma.currentPage.appendChild(root);
    var varMap = {};
    var collection = figma.variables.createVariableCollection("Design Tokens");
    var lightModeId = collection.modes[0].modeId;
    collection.renameMode(lightModeId, "Light");
    for (var name of tokenNames) {
      var entry = tokens[name];
      var v = figma.variables.createVariable(name, collection, "COLOR");
      v.setValueForMode(lightModeId, parseColor(entry.light));
      varMap[name] = v;
      currentLightHex[name] = entry.light;
    }
    for (var name2 of tokenNames) {
      try {
        var ps = figma.createPaintStyle();
        ps.name = name2;
        var base = hexToRgb(currentLightHex[name2]);
        ps.paints = [
          figma.variables.setBoundVariableForPaint({ type: "SOLID", color: base }, "color", varMap[name2])
        ];
      } catch (e) {}
    }
    var uiMediumFamily = sansFamily === "Inter" ? "Inter" : sansSemiboldFamily;
    var uiMediumStyle = sansFamily === "Inter" ? "Medium" : sansSemiboldStyle;
    var ctx = {
      tokens,
      tokenNames,
      typography,
      radiusPx,
      shadow,
      projectName,
      projectDescription,
      root,
      varMap,
      collection,
      lightModeId,
      typeStyleMap: {},
      sansFamily,
      sansSemiboldFamily,
      sansSemiboldStyle,
      sansMediumFamily,
      sansMediumStyle,
      serifFont,
      monoFont,
      uiMediumFamily,
      uiMediumStyle,
      btnComps: [],
      btnCompMap: {},
      accComps: [],
      accCompMap: {},
      altComps: [],
      altCompMap: {},
      adlgComps: [],
      adlgCompMap: {},
      docs,
      rad: function(factor) {
        return Math.max(0, Math.round(radiusPx * factor));
      }
    };
    buildCoverSection(ctx);
    buildColorsSection(ctx);
    await buildTypographySection(ctx);
    buildCornerSection(ctx);
    buildShadowSection(ctx);
    buildTailwindColorsSection(ctx);
    buildTailwindSpacingSection(ctx);
    var accordionLibrary = buildAccordionSection(ctx);
    ctx.accComps = accordionLibrary.comps;
    ctx.accCompMap = accordionLibrary.map;
    var buttonLibrary = buildButtonSection(ctx);
    ctx.btnComps = buttonLibrary.comps;
    ctx.btnCompMap = buttonLibrary.map;
    var alertLibrary = buildAlertSection(ctx);
    ctx.altComps = alertLibrary.comps;
    ctx.altCompMap = alertLibrary.map;
    var rootKids = ctx.root.children;
    var buttonSectionIndex = -1;
    for (var rki = 0;rki < rootKids.length; rki++) {
      if (rootKids[rki].name === "Button")
        buttonSectionIndex = rki;
    }
    if (buttonSectionIndex >= 0) {
      var alertSection = rootKids[rootKids.length - 1];
      ctx.root.insertChild(buttonSectionIndex, alertSection);
    }
    var alertDialogLibrary = buildAlertDialogSection(ctx);
    ctx.adlgComps = alertDialogLibrary.comps;
    ctx.adlgCompMap = alertDialogLibrary.map;
    var rootKids2 = ctx.root.children;
    var alertSectionIndex = -1;
    for (var rki2 = 0;rki2 < rootKids2.length; rki2++) {
      if (rootKids2[rki2].name === "Alert")
        alertSectionIndex = rki2;
    }
    if (alertSectionIndex >= 0) {
      var alertDialogSection = rootKids2[rootKids2.length - 1];
      ctx.root.insertChild(alertSectionIndex + 1, alertDialogSection);
    }
    buildBadgeSection(ctx);
    buildFormsSection(ctx);
    buildDisplaySection(ctx);
    buildNavigationSection(ctx);
    buildOverlaysSection(ctx);
    buildInteractiveSection(ctx);
    await flushFadedFills();
    var docsGallery = null;
    var buttonDocs = null;
    if (hasDocs) {
      docsGallery = await createSnapshotGallery(ctx);
    } else {
      var docsKit = createUiKit(ctx);
      var accordionDocs = createAccordionDocsPage(docsKit);
      figma.currentPage.appendChild(accordionDocs);
      accordionDocs.x = 0;
      accordionDocs.y = 0;
      var alertDocs = createAlertDocsPage(docsKit);
      figma.currentPage.appendChild(alertDocs);
      alertDocs.x = accordionDocs.width + 160;
      alertDocs.y = 0;
      var alertDialogDocs = createAlertDialogDocsPage(docsKit);
      figma.currentPage.appendChild(alertDialogDocs);
      alertDialogDocs.x = alertDocs.x + alertDocs.width + 160;
      alertDialogDocs.y = 0;
      buttonDocs = createButtonDocsPage(docsKit);
      figma.currentPage.appendChild(buttonDocs);
      buttonDocs.x = alertDialogDocs.x + alertDialogDocs.width + 160;
      buttonDocs.y = 0;
      var buttonGroupDocs = createButtonGroupDocsPage(docsKit);
      figma.currentPage.appendChild(buttonGroupDocs);
      buttonGroupDocs.x = buttonDocs.x + buttonDocs.width + 160;
      buttonGroupDocs.y = 0;
      root.name = projectName + " · Library";
      root.x = buttonGroupDocs.x + buttonGroupDocs.width + 160;
      root.y = 0;
    }
    await flushFadedFills();
    try {
      figma.currentPage.backgrounds = [
        {
          type: "SOLID",
          color: hexToRgb(tokens.background ? tokens.background.light : "#FFFFFF")
        }
      ];
    } catch (e) {}
    if (docsGallery) {
      figma.viewport.scrollAndZoomIntoView([docsGallery]);
    } else if (buttonDocs) {
      figma.viewport.scrollAndZoomIntoView([buttonDocs]);
    }
  }

  // src/main.ts
  figma.showUI(__html__, { width: 420, height: 340 });
  var chunkBuffer = null;
  figma.ui.onmessage = async function(t) {
    try {
      if (t && t.__irohaChunk) {
        var info = t.__irohaChunk;
        if (!chunkBuffer || chunkBuffer.total !== info.total) {
          chunkBuffer = { total: info.total, parts: [], received: 0 };
        }
        chunkBuffer.parts[info.index] = String(info.data || "");
        chunkBuffer.received++;
        if (chunkBuffer.received < chunkBuffer.total)
          return;
        var raw = chunkBuffer.parts.join("");
        chunkBuffer = null;
        t = JSON.parse(raw);
      }
      await importTokens(t);
      figma.notify("Design system imported ✓");
      figma.closePlugin();
    } catch (e) {
      chunkBuffer = null;
      figma.notify("Gagal: " + (e && e.message ? e.message : e), { error: true });
    }
  };
  globalThis.__irohaImportTokens = importTokens;
})();
