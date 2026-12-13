// Button instances used by the documentation pages.

import { setFadedFills, tokenHex, tokenPaint } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame } from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import { BUTTON_SIZES } from "../components/button";
import type { UiKit } from "../ui-kit";

export interface ButtonPreviewOptions {
  label?: string;
  leftIcon?: boolean;
  rightIcon?: boolean;
  iconOnly?: boolean;
  hover?: boolean;
  disabled?: boolean;
  icon?: string;
}

export interface ButtonElements {
  findButtonComponent(variant: string, size: string): ComponentNode | null;
  setInstanceLabel(instance: InstanceNode, text: string): void;
  buttonMetric(size: string): (typeof BUTTON_SIZES)[number];
  buttonInstance(
    variant: string,
    size: string,
    label?: string,
  ): InstanceNode | null;
  buttonPreview(
    variant: string,
    size: string,
    options?: ButtonPreviewOptions,
  ): SceneNode;
}

export function createButtonElements(kit: UiKit): ButtonElements {
  var varMap = kit.varMap;
  var radiusPx = kit.radiusPx;
  var btnComps = kit.btnComps;
  var btnCompMap = kit.btnCompMap;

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
    options?: ButtonPreviewOptions,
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
        makeTokenText(
          "Button",
          14,
          "Regular",
          "primary-foreground",
          varMap,
          undefined,
          kit.sansFamily,
        ),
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

  return {
    findButtonComponent: findButtonComponent,
    setInstanceLabel: setInstanceLabel,
    buttonMetric: buttonMetric,
    buttonInstance: buttonInstance,
    buttonPreview: buttonPreview,
  };
}
