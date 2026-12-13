// Documentation sections that assemble the generated component sets.

import { makeComponentSet } from "../../lib/components";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { createNavigationComponents } from "../components/navigation";
import { createUiKit } from "../ui-kit";
import type { ImportContext } from "../types";

export function buildNavigationSection(ctx: ImportContext): void {
  var root = ctx.root;
  var kit = createUiKit(ctx);
  var addSetBlock = kit.addSetBlock;
  var {
    buildBreadcrumbComponent,
    buildPaginationComponent,
    buildTabsComponent,
    buildAccordionComponent,
  } = createNavigationComponents(kit);
  // ── Section: Navigation ──
  var secNav = makeSectionFrame(
    "Components · Navigation",
    "Navigation & Disclosure",
    "Breadcrumbs, pagination, tabs, and accordions",
  );
  var navWrap = makeFrame("Components", "VERTICAL", 32);
  navWrap.fills = [];
  addSetBlock(
    navWrap,
    "Breadcrumb",
    makeComponentSet(
      "Breadcrumb",
      [
        {
          name: "State=Default",
          build: function () {
            return buildBreadcrumbComponent(false);
          },
        },
        {
          name: "State=Collapsed",
          build: function () {
            return buildBreadcrumbComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Pagination",
    makeComponentSet(
      "Pagination",
      [
        {
          name: "State=Default",
          build: function () {
            return buildPaginationComponent(false);
          },
        },
        {
          name: "State=Compact",
          build: function () {
            return buildPaginationComponent(true);
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Tabs",
    makeComponentSet(
      "Tabs",
      [
        {
          name: "Variant=Default",
          build: function () {
            return buildTabsComponent("Default");
          },
        },
        {
          name: "Variant=Line",
          build: function () {
            return buildTabsComponent("Line");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    navWrap,
    "Accordion",
    makeComponentSet(
      "Accordion",
      [
        {
          name: "State=Closed",
          build: function () {
            return buildAccordionComponent(false);
          },
        },
        {
          name: "State=Open",
          build: function () {
            return buildAccordionComponent(true);
          },
        },
      ],
      2,
    ),
  );
  secNav.appendChild(navWrap);
  root.appendChild(secNav);
}
