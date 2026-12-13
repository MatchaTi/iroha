// Small composite UI helpers shared by the component and screen builders.

import { tokenPaint } from "../lib/color";
import { makeFrame, makeText, makeWrappedText } from "../lib/nodes";
import { makeTokenText } from "../lib/text";
import type { ImportContext } from "./types";

export interface UiKit extends ImportContext {
  addSetBlock(parent: FrameNode, title: string, set: ComponentSetNode): void;
  miniButton(
    label: string,
    variant: "default" | "outline" | "destructive",
  ): FrameNode;
  avatarCircle(px: number, initials: string, fontSize: number): FrameNode;
  bubble(text: string, mine: boolean, maxWidth: number): FrameNode;
}

export function createUiKit(ctx: ImportContext): UiKit {
  var varMap = ctx.varMap;
  var rad = ctx.rad;
  var sansFamily = ctx.sansFamily;
  var uiMediumFamily = ctx.uiMediumFamily;
  var uiMediumStyle = ctx.uiMediumStyle;

  function addSetBlock(
    parent: FrameNode,
    title: string,
    set: ComponentSetNode,
  ) {
    var block = makeFrame("Block · " + title, "VERTICAL", 10);
    block.fills = [];
    block.appendChild(makeText(title, 14, "Medium", "#334155", "Label"));
    block.appendChild(set);
    parent.appendChild(block);
  }

  function miniButton(
    label: string,
    variant: "default" | "outline" | "destructive",
  ) {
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
    var fg =
      variant === "default"
        ? "primary-foreground"
        : variant === "destructive"
          ? "destructive-foreground"
          : "foreground";
    b.appendChild(
      makeTokenText(
        label,
        12,
        uiMediumStyle,
        fg,
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return b;
  }

  function avatarCircle(px: number, initials: string, fontSize: number) {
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
    f.appendChild(
      makeTokenText(
        initials,
        fontSize,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Fallback",
        uiMediumFamily,
      ),
    );
    return f;
  }

  function bubble(text: string, mine: boolean, maxWidth: number): FrameNode {
    var row = makeFrame("Message", "HORIZONTAL", 8);
    row.layoutAlign = "STRETCH";
    row.fills = [];
    row.primaryAxisAlignItems = mine ? "MAX" : "MIN";
    row.counterAxisAlignItems = "MIN";

    if (!mine) row.appendChild(avatarCircle(28, "IR", 10));

    var body = makeFrame("Bubble", "VERTICAL", 6, 14, 11);
    body.counterAxisSizingMode = "FIXED";
    body.counterAxisAlignItems = "MIN";
    body.cornerRadius = rad(1.8);
    body.fills = mine
      ? tokenPaint("primary", varMap)
      : tokenPaint("muted", varMap);
    var textNode = makeWrappedText(
      text,
      12,
      "Regular",
      mine ? "primary-foreground" : "foreground",
      varMap,
      maxWidth,
      "Text",
      sansFamily,
    );
    body.appendChild(textNode);
    row.appendChild(body);
    return row;
  }

  return {
    ...ctx,
    addSetBlock: addSetBlock,
    miniButton: miniButton,
    avatarCircle: avatarCircle,
    bubble: bubble,
  };
}
