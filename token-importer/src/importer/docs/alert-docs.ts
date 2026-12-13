// Alert documentation generated from the native Alert component set.
// Mirrors web/src/pages/designs/component-docs/alert.tsx.

import { tokenPaint } from "../../lib/color";
import { makeFrame } from "../../lib/nodes";
import { buildAlertSection, alertComponentKey } from "../components/alert";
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

type AlertGlyph = "info" | "circle" | "triangle" | false;

interface AlertConfig {
  variant?: "Default" | "Destructive";
  glyph?: AlertGlyph;
  action?: boolean;
  title: string;
  description?: string;
  actionLabel?: string;
}

var ICON_LAYERS = {
  info: "Icon / Info",
  circle: "Icon / Circle Alert",
  triangle: "Icon / Triangle Alert",
};

export function createAlertDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;

  // Make sure the component set exists even if the library builder changes.
  if (!kit.altComps.length) {
    var library = buildAlertSection(kit);
    kit.altComps = library.comps;
    kit.altCompMap = library.map;
  }

  function findAlertComponent(
    variant: string,
    icon: boolean,
    content: string,
    action: boolean,
  ): ComponentNode | null {
    var mapped =
      kit.altCompMap[alertComponentKey(variant, icon, content, action)];
    if (mapped) return mapped;
    for (var i = 0; i < kit.altComps.length; i++) {
      var comp = kit.altComps[i];
      if (
        comp.name.indexOf("Variant=" + variant) >= 0 &&
        comp.name.indexOf("Icon=" + (icon ? "True" : "False")) >= 0 &&
        comp.name.indexOf("Content=" + content) >= 0 &&
        comp.name.indexOf("Action=" + (action ? "Button" : "None")) >= 0
      ) {
        return comp;
      }
    }
    return null;
  }

  function setInstanceText(instance: InstanceNode, name: string, text: string) {
    try {
      var node = instance.findOne(function (n) {
        return n.type === "TEXT" && n.name === name;
      }) as TextNode | null;
      if (node) node.characters = text;
    } catch (e) {
      /* keep the component default */
    }
  }

  function setInstanceGlyph(instance: InstanceNode, glyph: AlertGlyph) {
    if (glyph === false) return;
    var target = ICON_LAYERS[glyph];
    for (var key in ICON_LAYERS) {
      var layerName = ICON_LAYERS[key as keyof typeof ICON_LAYERS];
      try {
        var node = instance.findOne(function (n) {
          return n.name === layerName;
        }) as SceneNode | null;
        if (node) node.visible = layerName === target;
      } catch (e) {
        /* keep the component default */
      }
    }
  }

  function alert(width: number, config: AlertConfig): FrameNode {
    var variant = config.variant || "Default";
    var glyph: AlertGlyph = config.glyph === undefined ? "info" : config.glyph;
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
    if (!comp) return wrap;

    var instance = comp.createInstance();
    instance.name =
      "Alert · " +
      variant +
      " / " +
      (withIcon ? "Icon" : "No icon") +
      " / " +
      (hasDescription ? "Title + Description" : "Title") +
      (withAction ? " / Action" : "");
    try {
      instance.layoutAlign = "STRETCH";
    } catch (e) {
      /* keep the natural width */
    }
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

  function docExample(): FrameNode {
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

    stack.appendChild(
      alert(512, {
        glyph: "info",
        title: "Scheduled maintenance",
        description:
          "Iroha will be read-only on Saturday from 02:00 to 04:00 UTC.",
      }),
    );
    stack.appendChild(
      alert(512, {
        variant: "Destructive",
        glyph: "circle",
        title: "Payment failed",
        description: "We could not charge your card ending in 4242.",
        action: true,
        actionLabel: "Retry",
      }),
    );
    stack.appendChild(
      alert(512, {
        glyph: "triangle",
        title: "Storage almost full",
        description: "You have used 92% of your plan's storage.",
      }),
    );

    return card;
  }

  function buildAlertDocsPage(): FrameNode {
    var page = createDocPage(kit, {
      breadcrumb: "Alert",
      title: "Alerts",
      description:
        "An alert highlights a message that needs the user's attention.",
      // Matches the website hero: 192px card with 24px padding.
      preview: alert(144, {
        glyph: "info",
        title: "Heads up!",
        description: "You can add components here.",
      }),
    });

    page.appendChild(docSeparator(kit));

    var tileSmall = 357.33;
    var tileInnerSmall = tileSmall - 48;

    var variants = docGrid([
      docRow([
        docTile(
          kit,
          "Default",
          alert(tileInnerSmall, {
            glyph: "info",
            title: "Information",
            description: "Something worth knowing.",
          }),
          tileSmall,
        ),
        docTile(
          kit,
          "Destructive",
          alert(tileInnerSmall, {
            variant: "Destructive",
            glyph: "circle",
            title: "Something went wrong",
            description: "Your changes could not be saved.",
          }),
          tileSmall,
        ),
      ]),
    ]);

    var contents = docGrid([
      docRow([
        docTile(
          kit,
          "Title only",
          alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon",
          }),
          tileSmall,
        ),
        docTile(
          kit,
          "Title + description",
          alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon",
            description: "Upgrade to keep your projects active.",
          }),
          tileSmall,
        ),
        docTile(
          kit,
          "Without icon",
          alert(tileInnerSmall, {
            glyph: false,
            title: "Your trial ends soon",
            description: "Upgrade to keep your projects active.",
          }),
          tileSmall,
        ),
      ]),
    ]);

    var composition = docGrid([
      docRow([
        docTile(
          kit,
          "With icon",
          alert(tileInnerSmall, {
            glyph: "triangle",
            title: "Unsaved changes",
            description: "Leaving now will discard them.",
          }),
          tileSmall,
        ),
        docTile(
          kit,
          "With action",
          alert(tileInnerSmall, {
            glyph: "info",
            title: "Update available",
            description: "A new version is ready to install.",
            action: true,
            actionLabel: "Update",
          }),
          tileSmall,
        ),
      ]),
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
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Variants", values: ["Default", "Destructive"] },
      { label: "Content", values: ["Title", "Title + Description"] },
      { label: "Icon", values: ["True", "False"] },
      { label: "Action", values: ["None", "Button action"] },
      { label: "State", values: ["Static (non-dismissible)"] },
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

  return buildAlertDocsPage();
}
