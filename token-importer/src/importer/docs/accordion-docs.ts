// Accordion documentation generated from the native Accordion component set.
// Mirrors web/src/pages/designs/component-docs/accordion.tsx.

import { tokenPaint } from "../../lib/color";
import { makeFrame } from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import { buildAccordionSection } from "../components/accordion";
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

type AccordionState = "Collapsed" | "Expanded";
type AccordionContent = "Title" | "Title + Description";

interface AccordionItemConfig {
  state: AccordionState;
  content?: AccordionContent;
  title: string;
  description?: string;
  body?: string;
  disabled?: boolean;
}

export function createAccordionDocsPage(kit: UiKit): FrameNode {
  var varMap = kit.varMap;
  var sansFamily = kit.sansFamily;
  var sansMediumFamily = kit.sansMediumFamily;
  var sansMediumStyle = kit.sansMediumStyle;

  // Make sure the component set exists even if the library builder changes.
  if (!kit.accComps.length) {
    var library = buildAccordionSection(kit);
    kit.accComps = library.comps;
    kit.accCompMap = library.map;
  }

  function findAccordionComponent(
    state: AccordionState,
    content: AccordionContent,
  ): ComponentNode | null {
    var mapped = kit.accCompMap[state + "|" + content];
    if (mapped) return mapped;
    for (var i = 0; i < kit.accComps.length; i++) {
      var comp = kit.accComps[i];
      if (
        comp.name.indexOf("State=" + state) >= 0 &&
        comp.name.indexOf("Content=" + content) >= 0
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

  function accordionItem(config: AccordionItemConfig): InstanceNode | null {
    var content = config.content || "Title";
    var comp = findAccordionComponent(config.state, content);
    if (!comp) return null;
    var instance = comp.createInstance();
    instance.name =
      "Accordion · " +
      config.state +
      " / " +
      (content === "Title" ? "Title" : "Title + Description");
    setInstanceText(instance, "Title", config.title);
    if (config.description != null) {
      setInstanceText(instance, "Description", config.description);
    }
    if (config.body != null) {
      setInstanceText(instance, "Content", config.body);
    }
    if (config.disabled) instance.opacity = 0.5;
    return instance;
  }

  function accordion(width: number, items: AccordionItemConfig[]): FrameNode {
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

    for (var i = 0; i < items.length; i++) {
      var instance = accordionItem(items[i]);
      if (!instance) continue;
      box.appendChild(instance);
      try {
        instance.layoutAlign = "STRETCH";
      } catch (e) {
        /* keep the natural width */
      }
      // The container owns the outer border; the last item drops its divider.
      if (i === items.length - 1) {
        try {
          instance.strokes = [];
        } catch (e) {
          /* keep the divider */
        }
      }
    }
    return box;
  }

  function docExample(): FrameNode {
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
    var title = makeTokenText(
      "Frequently asked",
      24,
      sansMediumStyle,
      "foreground",
      varMap,
      "Title",
      sansMediumFamily,
    );
    title.textAlignHorizontal = "CENTER";
    heading.appendChild(title);
    var description = makeTokenText(
      "Everything you need to know about the product.",
      14,
      "Regular",
      "foreground",
      varMap,
      "Description",
      sansFamily,
    );
    description.textAlignHorizontal = "CENTER";
    heading.appendChild(description);
    stack.appendChild(heading);

    stack.appendChild(
      accordion(512, [
        {
          state: "Expanded",
          content: "Title",
          title: "How do I get started?",
          body: "Create an account, pick a template, and publish your first project in minutes.",
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Can I change plans later?",
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Do you offer support?",
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Is there a free trial?",
        },
      ]),
    );

    return card;
  }

  function buildAccordionDocsPage(): FrameNode {
    var page = createDocPage(kit, {
      breadcrumb: "Accordion",
      title: "Accordions",
      description:
        "An accordion stacks sections of content and reveals one at a time.",
      // Matches the website hero: 192px card with 24px padding.
      preview: accordion(144, [
        {
          state: "Collapsed",
          content: "Title",
          title: "Is it accessible?",
        },
        {
          state: "Collapsed",
          content: "Title",
          title: "Is it styled?",
        },
      ]),
    });

    page.appendChild(docSeparator(kit));

    var tileSmall = 357.33;
    var tileInnerSmall = tileSmall - 48;

    var types = docGrid([
      docRow([
        docTile(
          kit,
          "Single",
          accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "First item",
              body: "Only one opens.",
            },
            {
              state: "Collapsed",
              content: "Title",
              title: "Second item",
            },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Multiple",
          accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "First item",
              body: "Stays open.",
            },
            {
              state: "Expanded",
              content: "Title",
              title: "Second item",
              body: "Also stays open.",
            },
          ]),
          tileSmall,
        ),
      ]),
    ]);

    var contents = docGrid([
      docRow([
        docTile(
          kit,
          "Title only",
          accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title",
              title: "Question",
              body: "Answer content.",
            },
          ]),
          tileSmall,
        ),
        docTile(
          kit,
          "Title + description",
          accordion(tileInnerSmall, [
            {
              state: "Expanded",
              content: "Title + Description",
              title: "Question",
              description: "Short supporting text.",
              body: "Answer content.",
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
            "Collapsed",
            accordion(tileInnerSmall, [
              {
                state: "Collapsed",
                content: "Title",
                title: "Question",
              },
            ]),
            tileSmall,
          ),
          docTile(
            kit,
            "Expanded",
            accordion(tileInnerSmall, [
              {
                state: "Expanded",
                content: "Title",
                title: "Question",
                body: "Answer content.",
              },
            ]),
            tileSmall,
          ),
          docTile(
            kit,
            "Disabled",
            accordion(tileInnerSmall, [
              {
                state: "Collapsed",
                content: "Title",
                title: "Question",
                disabled: true,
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
    var specRows: Array<{ label: string; values: string[] }> = [
      { label: "Types", values: ["Single", "Multiple"] },
      { label: "Content", values: ["Title only", "Title + Description"] },
      { label: "State", values: ["Collapsed", "Expanded", "Disabled"] },
      { label: "Icon", values: ["Chevron down", "Chevron up"] },
      {
        label: "Container",
        values: ["Bordered", "Rounded", "Divided rows"],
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

  return buildAccordionDocsPage();
}
