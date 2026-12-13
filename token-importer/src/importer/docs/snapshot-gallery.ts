// Legacy documentation gallery: replays a DOM snapshot bundled by old exports.

import { solid } from "../../lib/color";
import { makeFrame, makeWrappedText } from "../../lib/nodes";
import { makeTokenText } from "../../lib/text";
import { buildSnapshotPage, loadSnapshotFonts } from "../../lib/snapshot";
import type { ImportContext } from "../types";

export async function createSnapshotGallery(
  ctx: ImportContext,
): Promise<FrameNode> {
  var varMap = ctx.varMap;
  var docs = ctx.docs;
  var root = ctx.root;
  var projectName = ctx.projectName;
  var projectDescription = ctx.projectDescription;
  var sansFamily = ctx.sansFamily;
  var sansSemiboldFamily = ctx.sansSemiboldFamily;
  var sansSemiboldStyle = ctx.sansSemiboldStyle;
  async function buildDocsGallery(): Promise<FrameNode> {
    root.name = projectName + " · Library";

    var gallery = makeFrame(projectName + " · Documentation", "VERTICAL", 72);
    gallery.fills = solid("#F8FAFC");
    gallery.paddingLeft = gallery.paddingRight = 120;
    gallery.paddingTop = gallery.paddingBottom = 120;
    gallery.cornerRadius = 40;
    figma.currentPage.appendChild(gallery);
    gallery.x = 0;
    gallery.y = 0;

    var eyebrow = makeTokenText(
      "DESIGN SYSTEM",
      11,
      "Medium",
      "muted-foreground",
      varMap,
      "Eyebrow",
    );
    eyebrow.letterSpacing = { unit: "PIXELS", value: 2 };
    gallery.appendChild(eyebrow);
    gallery.appendChild(
      makeWrappedText(
        projectName + " Design System",
        56,
        sansSemiboldStyle,
        "foreground",
        varMap,
        1100,
        "Title",
        sansSemiboldFamily,
      ),
    );
    gallery.appendChild(
      makeWrappedText(
        projectDescription ||
          "Every documentation page, rebuilt as editable Figma layers.",
        18,
        "Regular",
        "muted-foreground",
        varMap,
        900,
        "Description",
        sansFamily,
      ),
    );

    var fonts = await loadSnapshotFonts(docs);
    var groups = [
      { name: "Overview", cols: 3 },
      { name: "Components", cols: 3 },
      { name: "Preview", cols: 2 },
    ];
    for (var gi = 0; gi < groups.length; gi++) {
      var pages: any[] = [];
      for (var di = 0; di < docs.length; di++) {
        if (docs[di].group === groups[gi].name) pages.push(docs[di]);
      }
      if (!pages.length) continue;

      var section = makeFrame("Section · " + groups[gi].name, "VERTICAL", 24);
      section.fills = [];
      var sectionTitle = makeTokenText(
        groups[gi].name.toUpperCase(),
        11,
        "Medium",
        "muted-foreground",
        varMap,
        "Section Title",
      );
      sectionTitle.letterSpacing = { unit: "PIXELS", value: 1.4 };
      section.appendChild(sectionTitle);

      var row: FrameNode | null = null;
      for (var pi = 0; pi < pages.length; pi++) {
        if (pi % groups[gi].cols === 0) {
          row = makeFrame("Row", "HORIZONTAL", 96);
          row.fills = [];
          row.counterAxisAlignItems = "MIN";
          section.appendChild(row);
        }
        var page = pages[pi];
        var cell = makeFrame(
          "Page · " + String(page.title || page.id || "Page"),
          "VERTICAL",
          12,
        );
        cell.fills = [];
        var caption = makeFrame("Caption", "HORIZONTAL", 10);
        caption.fills = [];
        caption.counterAxisAlignItems = "CENTER";
        caption.appendChild(
          makeTokenText(
            String(page.title || page.id || "Page"),
            15,
            sansSemiboldStyle,
            "foreground",
            varMap,
            "Title",
            sansSemiboldFamily,
          ),
        );
        caption.appendChild(
          makeTokenText(
            String(Math.round(Number(page.width) || 1440)) +
              " × " +
              String(Math.round(Number(page.height) || 1)),
            11,
            "Regular",
            "muted-foreground",
            varMap,
            "Size",
            sansFamily,
          ),
        );
        cell.appendChild(caption);
        cell.appendChild(await buildSnapshotPage(page, fonts));
        if (row) row.appendChild(cell);
      }
      gallery.appendChild(section);
    }

    root.x = gallery.x + gallery.width + 160;
    root.y = 0;
    return gallery;
  }
  return buildDocsGallery();
}
