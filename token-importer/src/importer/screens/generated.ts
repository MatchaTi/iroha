// Product-surface mockups built from the generated tokens.
//
// These screens are kept for future library exports; `importTokens` currently
// only appends the Button documentation page and the token/library root.

import { tokenHex, tokenPaint, fade } from "../../lib/color";
import { makeIcon } from "../../lib/icons";
import { makeFrame, makeWrappedText } from "../../lib/nodes";
import { makeBox } from "../../lib/shapes";
import { makeShadows } from "../../lib/shadows";
import { makeTokenText } from "../../lib/text";
import type { UiKit } from "../ui-kit";

export function createGeneratedScreens(kit: UiKit) {
  var varMap = kit.varMap;
  var rad = kit.rad;
  var radiusPx = kit.radiusPx;
  var shadow = kit.shadow;
  var sansFamily = kit.sansFamily;
  var sansSemiboldFamily = kit.sansSemiboldFamily;
  var sansSemiboldStyle = kit.sansSemiboldStyle;
  var uiMediumFamily = kit.uiMediumFamily;
  var uiMediumStyle = kit.uiMediumStyle;
  var miniButton = kit.miniButton;
  var avatarCircle = kit.avatarCircle;
  var bubble = kit.bubble;

  function appSurface(name: string, width: number): FrameNode {
    var f = makeFrame(name, "VERTICAL", 0);
    f.resize(width, 1);
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "FIXED";
    f.counterAxisAlignItems = "MIN";
    f.fills = tokenPaint("background", varMap);
    f.strokes = tokenPaint("border", varMap);
    f.strokeWeight = 1;
    f.strokeAlign = "INSIDE";
    f.cornerRadius = Math.max(radiusPx * 2.6, 12);
    f.clipsContent = true;
    f.effects = makeShadows(shadow, 2);
    return f;
  }

  function brandMark(size: number, fontSize: number): FrameNode {
    var f = makeFrame("Mark", "HORIZONTAL", 0);
    f.resize(size, size);
    f.primaryAxisSizingMode = "FIXED";
    f.counterAxisSizingMode = "FIXED";
    f.primaryAxisAlignItems = "CENTER";
    f.counterAxisAlignItems = "CENTER";
    f.cornerRadius = rad(1.4);
    f.fills = tokenPaint("primary", varMap);
    f.appendChild(
      makeTokenText(
        "A",
        fontSize,
        sansSemiboldStyle,
        "primary-foreground",
        varMap,
        "Letter",
        sansSemiboldFamily,
      ),
    );
    return f;
  }

  function pill(label: string, bg: string, fg: string): FrameNode {
    var p = makeFrame("Badge", "HORIZONTAL", 0, 12, 5);
    p.cornerRadius = 999;
    p.fills = tokenPaint(bg, varMap);
    p.appendChild(
      makeTokenText(
        label,
        11,
        uiMediumStyle,
        fg,
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    return p;
  }

  function wideButton(label: string, filled: boolean): FrameNode {
    var b = makeFrame("Button", "HORIZONTAL", 0, 12, 9);
    b.primaryAxisAlignItems = "CENTER";
    b.counterAxisAlignItems = "CENTER";
    b.cornerRadius = rad(1.4);
    if (filled) {
      b.fills = tokenPaint("primary", varMap);
    } else {
      b.fills = [];
      b.strokes = tokenPaint("border", varMap);
      b.strokeWeight = 1;
      b.strokeAlign = "INSIDE";
    }
    b.appendChild(
      makeTokenText(
        label,
        12,
        uiMediumStyle,
        filled ? "primary-foreground" : "foreground",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    b.layoutAlign = "STRETCH";
    return b;
  }

  function appCard(name: string, width: number, vertical: boolean): FrameNode {
    var c = makeFrame(name, vertical ? "VERTICAL" : "HORIZONTAL", 10, 16, 16);
    if (width > 0) {
      c.resize(width, 1);
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "FIXED";
    }
    c.counterAxisAlignItems = "MIN";
    c.cornerRadius = rad(2.6);
    c.fills = tokenPaint("card", varMap);
    c.strokes = tokenPaint("border", varMap);
    c.strokeWeight = 1;
    c.strokeAlign = "INSIDE";
    c.effects = makeShadows(shadow, 0.8);
    return c;
  }

  function buildLandingScreen(width: number): FrameNode {
    var screen = appSurface("Landing Page", width);

    // Nav
    var nav = makeFrame("Nav", "HORIZONTAL", 12, 28, 14);
    nav.resize(width, 1);
    nav.primaryAxisSizingMode = "FIXED";
    nav.counterAxisSizingMode = "AUTO";
    nav.counterAxisAlignItems = "CENTER";
    nav.fills = tokenPaint("background", varMap);
    nav.strokes = tokenPaint("border", varMap);
    nav.strokeWeight = 1;
    nav.strokeAlign = "INSIDE";
    nav.strokeTopWeight = 0;
    nav.strokeLeftWeight = 0;
    nav.strokeRightWeight = 0;
    nav.strokeBottomWeight = 1;

    var brand = makeFrame("Brand", "HORIZONTAL", 8);
    brand.fills = [];
    brand.counterAxisAlignItems = "CENTER";
    brand.appendChild(brandMark(28, 12));
    brand.appendChild(
      makeTokenText(
        "Acme",
        14,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    nav.appendChild(brand);

    var spacerA = makeFrame("Spacer", "HORIZONTAL", 0);
    spacerA.fills = [];
    spacerA.layoutGrow = 1;
    nav.appendChild(spacerA);

    var links = makeFrame("Links", "HORIZONTAL", 20);
    links.fills = [];
    links.counterAxisAlignItems = "CENTER";
    var navLabels = ["Features", "Pricing", "FAQ"];
    for (var nl = 0; nl < navLabels.length; nl++) {
      links.appendChild(
        makeTokenText(
          navLabels[nl],
          13,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    nav.appendChild(links);

    var spacerB = makeFrame("Spacer", "HORIZONTAL", 0);
    spacerB.fills = [];
    spacerB.layoutGrow = 1;
    nav.appendChild(spacerB);

    var navActions = makeFrame("Actions", "HORIZONTAL", 8);
    navActions.fills = [];
    navActions.counterAxisAlignItems = "CENTER";
    navActions.appendChild(miniButton("Sign in", "outline"));
    navActions.appendChild(miniButton("Get started", "default"));
    nav.appendChild(navActions);
    screen.appendChild(nav);

    // Hero
    var hero = makeFrame("Hero", "VERTICAL", 14, 28, 56);
    hero.resize(width, 1);
    hero.primaryAxisSizingMode = "FIXED";
    hero.counterAxisSizingMode = "AUTO";
    hero.counterAxisAlignItems = "CENTER";
    hero.fills = [];
    hero.appendChild(
      pill("Introducing Acme 2.0", "secondary", "secondary-foreground"),
    );

    var headline = makeWrappedText(
      "Ship your product at the speed of thought",
      40,
      sansSemiboldStyle,
      "foreground",
      varMap,
      720,
      "Headline",
      sansSemiboldFamily,
    );
    headline.textAlignHorizontal = "CENTER";
    hero.appendChild(headline);

    var subhead = makeWrappedText(
      "Acme gives your team the building blocks to design, prototype and launch — all in one place, beautifully consistent on every screen.",
      14,
      "Regular",
      "muted-foreground",
      varMap,
      560,
      "Subhead",
      sansFamily,
    );
    subhead.textAlignHorizontal = "CENTER";
    hero.appendChild(subhead);

    var emailRow = makeFrame("Email capture", "HORIZONTAL", 8);
    emailRow.fills = [];
    emailRow.counterAxisAlignItems = "CENTER";
    var inputFrame = makeFrame("Input", "HORIZONTAL", 0, 14, 0);
    inputFrame.resize(320, 40);
    inputFrame.primaryAxisSizingMode = "FIXED";
    inputFrame.counterAxisSizingMode = "FIXED";
    inputFrame.primaryAxisAlignItems = "MIN";
    inputFrame.counterAxisAlignItems = "CENTER";
    inputFrame.cornerRadius = rad(1.8);
    inputFrame.fills = fade(tokenPaint("input", varMap, "#E5E5E5"), 0.5);
    inputFrame.appendChild(
      makeTokenText(
        "you@company.com",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Placeholder",
        sansFamily,
      ),
    );
    emailRow.appendChild(inputFrame);
    emailRow.appendChild(miniButton("Get started", "default"));
    hero.appendChild(emailRow);

    hero.appendChild(
      makeTokenText(
        "Free 14-day trial · No credit card required",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Caption",
        sansFamily,
      ),
    );
    screen.appendChild(hero);

    // Features
    var features = makeFrame("Features", "VERTICAL", 18, 28, 40);
    features.resize(width, 1);
    features.primaryAxisSizingMode = "FIXED";
    features.counterAxisSizingMode = "AUTO";
    features.counterAxisAlignItems = "CENTER";
    features.fills = [];
    var featuresHeading = makeTokenText(
      "Everything you need",
      26,
      sansSemiboldStyle,
      "foreground",
      varMap,
      "Title",
      sansSemiboldFamily,
    );
    featuresHeading.textAlignHorizontal = "CENTER";
    features.appendChild(featuresHeading);
    var featuresSub = makeTokenText(
      "One toolkit, endless possibilities.",
      13,
      "Regular",
      "muted-foreground",
      varMap,
      "Subtitle",
      sansFamily,
    );
    featuresSub.textAlignHorizontal = "CENTER";
    features.appendChild(featuresSub);

    var featureRow = makeFrame("Cards", "HORIZONTAL", 16);
    featureRow.fills = [];
    var featureCardW = Math.round((width - 56 - 32) / 3);
    var featureData = [
      {
        title: "Blazing fast",
        body: "Optimized defaults that keep every interaction under a frame budget.",
      },
      {
        title: "Composable blocks",
        body: "Hundreds of blocks that snap together without fighting your styles.",
      },
      {
        title: "Accessible by default",
        body: "WAI-ARIA compliant primitives with keyboard support out of the box.",
      },
    ];
    for (var fi = 0; fi < featureData.length; fi++) {
      var fc = appCard(
        "Feature · " + featureData[fi].title,
        featureCardW,
        true,
      );
      fc.counterAxisAlignItems = "CENTER";
      var iconWrap = makeFrame("Icon", "HORIZONTAL", 0);
      iconWrap.resize(40, 40);
      iconWrap.primaryAxisSizingMode = "FIXED";
      iconWrap.counterAxisSizingMode = "FIXED";
      iconWrap.primaryAxisAlignItems = "CENTER";
      iconWrap.counterAxisAlignItems = "CENTER";
      iconWrap.cornerRadius = 999;
      iconWrap.fills = tokenPaint("muted", varMap);
      iconWrap.appendChild(
        makeIcon("check", tokenHex("primary", "#000000"), 18),
      );
      fc.appendChild(iconWrap);
      var fcTitle = makeTokenText(
        featureData[fi].title,
        15,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      );
      fcTitle.textAlignHorizontal = "CENTER";
      fc.appendChild(fcTitle);
      var fcBody = makeWrappedText(
        featureData[fi].body,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        featureCardW - 48,
        "Body",
        sansFamily,
      );
      fcBody.textAlignHorizontal = "CENTER";
      fc.appendChild(fcBody);
      featureRow.appendChild(fc);
    }
    features.appendChild(featureRow);
    screen.appendChild(features);

    // Pricing
    var pricing = makeFrame("Pricing", "VERTICAL", 18, 28, 48);
    pricing.resize(width, 1);
    pricing.primaryAxisSizingMode = "FIXED";
    pricing.counterAxisSizingMode = "AUTO";
    pricing.counterAxisAlignItems = "CENTER";
    pricing.fills = [];
    var pricingHeading = makeTokenText(
      "Pricing",
      26,
      sansSemiboldStyle,
      "foreground",
      varMap,
      "Title",
      sansSemiboldFamily,
    );
    pricingHeading.textAlignHorizontal = "CENTER";
    pricing.appendChild(pricingHeading);
    var pricingSub = makeTokenText(
      "Start free, upgrade when you grow.",
      13,
      "Regular",
      "muted-foreground",
      varMap,
      "Subtitle",
      sansFamily,
    );
    pricingSub.textAlignHorizontal = "CENTER";
    pricing.appendChild(pricingSub);

    var pricingRow = makeFrame("Cards", "HORIZONTAL", 16);
    pricingRow.fills = [];
    var priceData = [
      {
        name: "Free",
        price: "$0",
        period: "",
        body: "For side projects and trying things out.",
        features: ["3 projects", "Community support", "Basic analytics"],
        cta: "Start for free",
        highlight: false,
      },
      {
        name: "Pro",
        price: "$20",
        period: "/month",
        body: "For professional builders and small teams.",
        features: [
          "Unlimited projects",
          "Priority support",
          "Advanced analytics",
          "Custom domains",
        ],
        cta: "Get started",
        highlight: true,
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "",
        body: "For organizations with advanced needs.",
        features: [
          "SSO & SAML",
          "Dedicated support",
          "SLA guarantee",
          "Audit logs",
        ],
        cta: "Contact sales",
        highlight: false,
      },
    ];
    var priceCardW = Math.round((width - 56 - 32) / 3);
    for (var pi = 0; pi < priceData.length; pi++) {
      var pd = priceData[pi];
      var pc = appCard("Plan · " + pd.name, priceCardW, true);
      if (pd.highlight) {
        pc.strokes = tokenPaint("ring", varMap);
        pc.strokeWeight = 2;
      }
      pc.appendChild(
        makeTokenText(
          pd.name,
          15,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Name",
          sansSemiboldFamily,
        ),
      );
      var pdBody = makeWrappedText(
        pd.body,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        priceCardW - 32,
        "Description",
        sansFamily,
      );
      pc.appendChild(pdBody);

      var priceLine = makeFrame("Price", "HORIZONTAL", 4);
      priceLine.fills = [];
      priceLine.counterAxisAlignItems = "MAX";
      priceLine.appendChild(
        makeTokenText(
          pd.price,
          26,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      if (pd.period) {
        priceLine.appendChild(
          makeTokenText(
            pd.period,
            12,
            "Regular",
            "muted-foreground",
            varMap,
            "Period",
            sansFamily,
          ),
        );
      }
      pc.appendChild(priceLine);

      for (var pf = 0; pf < pd.features.length; pf++) {
        var fRow = makeFrame("Feature", "HORIZONTAL", 8);
        fRow.fills = [];
        fRow.counterAxisAlignItems = "CENTER";
        fRow.appendChild(makeIcon("check", tokenHex("primary", "#000000"), 14));
        fRow.appendChild(
          makeTokenText(
            pd.features[pf],
            12,
            "Regular",
            "foreground",
            varMap,
            "Text",
            sansFamily,
          ),
        );
        pc.appendChild(fRow);
      }
      pc.appendChild(wideButton(pd.cta, pd.highlight));
      pricingRow.appendChild(pc);
    }
    pricing.appendChild(pricingRow);
    screen.appendChild(pricing);

    // Footer
    var footer = makeFrame("Footer", "VERTICAL", 12, 28, 24);
    footer.resize(width, 1);
    footer.primaryAxisSizingMode = "FIXED";
    footer.counterAxisSizingMode = "AUTO";
    footer.fills = [];
    footer.strokes = tokenPaint("border", varMap);
    footer.strokeWeight = 1;
    footer.strokeAlign = "INSIDE";
    footer.strokeTopWeight = 1;
    footer.strokeLeftWeight = 0;
    footer.strokeRightWeight = 0;
    footer.strokeBottomWeight = 0;

    var footerRow = makeFrame("Row", "HORIZONTAL", 12);
    footerRow.fills = [];
    footerRow.counterAxisAlignItems = "CENTER";
    var footerBrand = makeFrame("Brand", "HORIZONTAL", 8);
    footerBrand.fills = [];
    footerBrand.counterAxisAlignItems = "CENTER";
    footerBrand.appendChild(brandMark(28, 12));
    footerBrand.appendChild(
      makeTokenText(
        "Acme",
        14,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    footerRow.appendChild(footerBrand);
    var footerSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    footerSpacer.fills = [];
    footerSpacer.layoutGrow = 1;
    footerRow.appendChild(footerSpacer);
    var footerLinks = makeFrame("Links", "HORIZONTAL", 18);
    footerLinks.fills = [];
    footerLinks.counterAxisAlignItems = "CENTER";
    for (var fl = 0; fl < navLabels.length; fl++) {
      footerLinks.appendChild(
        makeTokenText(
          navLabels[fl],
          12,
          "Regular",
          "muted-foreground",
          varMap,
          "Link",
          sansFamily,
        ),
      );
    }
    footerRow.appendChild(footerLinks);
    footer.appendChild(footerRow);

    var footerRule = makeBox(
      "Divider",
      width - 56,
      1,
      tokenPaint("border", varMap),
    );
    footerRule.layoutAlign = "STRETCH";
    footer.appendChild(footerRule);
    var copyright = makeTokenText(
      "© 2026 Acme Inc. All rights reserved.",
      11,
      "Regular",
      "muted-foreground",
      varMap,
      "Copyright",
      sansFamily,
    );
    copyright.textAlignHorizontal = "CENTER";
    copyright.layoutAlign = "STRETCH";
    footer.appendChild(copyright);
    screen.appendChild(footer);

    return screen;
  }

  function sidebarItem(label: string, active: boolean): FrameNode {
    var item = makeFrame("Item · " + label, "HORIZONTAL", 8, 10, 8);
    item.layoutAlign = "STRETCH";
    item.counterAxisAlignItems = "CENTER";
    item.cornerRadius = rad(1.4);
    item.fills = active ? tokenPaint("sidebar-accent", varMap) : [];
    var dot = makeBox(
      "Icon",
      14,
      14,
      active
        ? tokenPaint("primary", varMap)
        : fade(tokenPaint("muted-foreground", varMap), 0.4),
      4,
    );
    item.appendChild(dot);
    var labelText = makeTokenText(
      label,
      12,
      active ? uiMediumStyle : "Regular",
      active ? "sidebar-accent-foreground" : "sidebar-foreground",
      varMap,
      "Label",
      active ? uiMediumFamily : sansFamily,
    );
    labelText.layoutGrow = 1;
    item.appendChild(labelText);
    return item;
  }

  function buildDashboardScreen(width: number): FrameNode {
    var screen = appSurface("Dashboard", width);
    var body = makeFrame("Body", "HORIZONTAL", 0);
    body.resize(width, 1);
    body.primaryAxisSizingMode = "FIXED";
    body.counterAxisSizingMode = "AUTO";
    body.counterAxisAlignItems = "MIN";
    body.fills = [];
    screen.appendChild(body);

    // Sidebar
    var sidebar = makeFrame("Sidebar", "VERTICAL", 18, 14, 18);
    sidebar.resize(236, 1);
    sidebar.primaryAxisSizingMode = "AUTO";
    sidebar.counterAxisSizingMode = "FIXED";
    sidebar.counterAxisAlignItems = "MIN";
    sidebar.layoutAlign = "STRETCH";
    sidebar.fills = tokenPaint("sidebar", varMap);
    sidebar.strokes = tokenPaint("sidebar-border", varMap);
    sidebar.strokeWeight = 1;
    sidebar.strokeAlign = "INSIDE";
    sidebar.strokeTopWeight = 0;
    sidebar.strokeBottomWeight = 0;
    sidebar.strokeLeftWeight = 0;
    sidebar.strokeRightWeight = 1;

    var sideBrand = makeFrame("Brand", "HORIZONTAL", 10);
    sideBrand.layoutAlign = "STRETCH";
    sideBrand.fills = [];
    sideBrand.counterAxisAlignItems = "CENTER";
    sideBrand.appendChild(brandMark(32, 13));
    var sideNames = makeFrame("Names", "VERTICAL", 1);
    sideNames.fills = [];
    sideNames.appendChild(
      makeTokenText(
        "Acme Inc",
        13,
        sansSemiboldStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    sideNames.appendChild(
      makeTokenText(
        "Enterprise plan",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Plan",
        sansFamily,
      ),
    );
    sideBrand.appendChild(sideNames);
    sidebar.appendChild(sideBrand);

    function sidebarGroup(title: string, items: string[], activeName: string) {
      var group = makeFrame("Group · " + title, "VERTICAL", 4);
      group.layoutAlign = "STRETCH";
      group.fills = [];
      var groupLabel = makeTokenText(
        title,
        10,
        uiMediumStyle,
        "muted-foreground",
        varMap,
        "Group Label",
        uiMediumFamily,
      );
      groupLabel.letterSpacing = { unit: "PIXELS", value: 0.6 };
      group.appendChild(groupLabel);
      for (var si = 0; si < items.length; si++) {
        group.appendChild(sidebarItem(items[si], items[si] === activeName));
      }
      return group;
    }

    sidebar.appendChild(
      sidebarGroup(
        "PLATFORM",
        ["Dashboard", "Analytics", "Customers", "Settings"],
        "Dashboard",
      ),
    );
    sidebar.appendChild(
      sidebarGroup("SUPPORT", ["Help center", "Feedback"], ""),
    );
    var sideSpacer = makeFrame("Spacer", "VERTICAL", 0);
    sideSpacer.fills = [];
    sideSpacer.layoutGrow = 1;
    sideSpacer.layoutAlign = "STRETCH";
    sidebar.appendChild(sideSpacer);
    var sideUser = makeFrame("User", "HORIZONTAL", 10);
    sideUser.layoutAlign = "STRETCH";
    sideUser.fills = [];
    sideUser.counterAxisAlignItems = "CENTER";
    sideUser.appendChild(avatarCircle(32, "AM", 12));
    var userName = makeFrame("Names", "VERTICAL", 1);
    userName.fills = [];
    userName.appendChild(
      makeTokenText(
        "Aimyon",
        12,
        uiMediumStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        uiMediumFamily,
      ),
    );
    userName.appendChild(
      makeTokenText(
        "aimyon@acme.com",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Email",
        sansFamily,
      ),
    );
    sideUser.appendChild(userName);
    sidebar.appendChild(sideUser);
    body.appendChild(sidebar);

    // Main
    var main = makeFrame("Main", "VERTICAL", 0);
    main.layoutGrow = 1;
    main.primaryAxisSizingMode = "AUTO";
    main.counterAxisSizingMode = "AUTO";
    main.counterAxisAlignItems = "MIN";
    main.fills = [];
    body.appendChild(main);

    var header = makeFrame("Header", "HORIZONTAL", 10, 20, 14);
    header.layoutAlign = "STRETCH";
    header.counterAxisAlignItems = "CENTER";
    header.fills = tokenPaint("background", varMap);
    header.strokes = tokenPaint("border", varMap);
    header.strokeWeight = 1;
    header.strokeAlign = "INSIDE";
    header.strokeTopWeight = 0;
    header.strokeLeftWeight = 0;
    header.strokeRightWeight = 0;
    header.strokeBottomWeight = 1;
    var headerTitles = makeFrame("Titles", "VERTICAL", 1);
    headerTitles.fills = [];
    headerTitles.appendChild(
      makeTokenText(
        "Dashboard",
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    headerTitles.appendChild(
      makeTokenText(
        "Welcome back, here's what's happening today.",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Subtitle",
        sansFamily,
      ),
    );
    header.appendChild(headerTitles);
    var headerSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    headerSpacer.fills = [];
    headerSpacer.layoutGrow = 1;
    header.appendChild(headerSpacer);
    var headerActions = makeFrame("Actions", "HORIZONTAL", 8);
    headerActions.fills = [];
    headerActions.counterAxisAlignItems = "CENTER";
    headerActions.appendChild(miniButton("Download report", "outline"));
    headerActions.appendChild(miniButton("New transaction", "default"));
    header.appendChild(headerActions);
    main.appendChild(header);

    var content = makeFrame("Content", "VERTICAL", 16, 20, 20);
    content.layoutAlign = "STRETCH";
    content.counterAxisAlignItems = "MIN";
    content.fills = tokenPaint("background", varMap);
    main.appendChild(content);

    var statW = Math.round((width - 236 - 40 - 36) / 4);
    var stats = makeFrame("Stats", "HORIZONTAL", 12);
    stats.layoutAlign = "STRETCH";
    stats.fills = [];
    var statData = [
      {
        label: "TOTAL REVENUE",
        value: "$45,231.50",
        delta: "+20.1% from last month",
      },
      {
        label: "SUBSCRIPTIONS",
        value: "+2,350",
        delta: "+180.1% from last month",
      },
      { label: "SALES", value: "+12,234", delta: "+19% from last month" },
      { label: "ACTIVE NOW", value: "573", delta: "+201 since last hour" },
    ];
    for (var si2 = 0; si2 < statData.length; si2++) {
      var sc = appCard("Stat · " + statData[si2].label, statW, true);
      sc.itemSpacing = 4;
      sc.appendChild(
        makeTokenText(
          statData[si2].label,
          10,
          uiMediumStyle,
          "muted-foreground",
          varMap,
          "Label",
          uiMediumFamily,
        ),
      );
      sc.appendChild(
        makeTokenText(
          statData[si2].value,
          20,
          sansSemiboldStyle,
          "foreground",
          varMap,
          "Value",
          sansSemiboldFamily,
        ),
      );
      sc.appendChild(
        makeTokenText(
          statData[si2].delta,
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Delta",
          sansFamily,
        ),
      );
      stats.appendChild(sc);
    }
    content.appendChild(stats);

    var chartRow = makeFrame("Charts", "HORIZONTAL", 12);
    chartRow.layoutAlign = "STRETCH";
    chartRow.counterAxisAlignItems = "MIN";
    chartRow.fills = [];
    var innerW = width - 236 - 40;
    var revenueW = Math.round((innerW - 12) * 0.62);
    var activityW = innerW - 12 - revenueW;

    var revenue = appCard("Revenue", revenueW, true);
    revenue.appendChild(
      makeTokenText(
        "Revenue",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    revenue.appendChild(
      makeTokenText(
        "Monthly revenue for the last year",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var chartArea = makeFrame("Chart", "HORIZONTAL", 5);
    chartArea.layoutAlign = "STRETCH";
    chartArea.counterAxisAlignItems = "MAX";
    chartArea.fills = [];
    var barHeights = [36, 58, 44, 72, 52, 88, 66, 104, 78, 96, 62, 90];
    var barW = Math.round((revenueW - 32 - 11 * 5) / 12);
    for (var bi = 0; bi < barHeights.length; bi++) {
      var bar = makeBox(
        "Bar",
        barW,
        barHeights[bi],
        fade(tokenPaint("primary", varMap), 0.75),
        4,
      );
      chartArea.appendChild(bar);
    }
    revenue.appendChild(chartArea);
    var monthRow = makeFrame("Months", "HORIZONTAL", 0);
    monthRow.layoutAlign = "STRETCH";
    monthRow.fills = [];
    monthRow.primaryAxisAlignItems = "SPACE_BETWEEN";
    var months = ["Jan", "Apr", "Jul", "Oct", "Dec"];
    for (var mi = 0; mi < months.length; mi++) {
      monthRow.appendChild(
        makeTokenText(
          months[mi],
          9,
          "Regular",
          "muted-foreground",
          varMap,
          "Month",
          sansFamily,
        ),
      );
    }
    revenue.appendChild(monthRow);
    chartRow.appendChild(revenue);

    var activity = appCard("Recent Activity", activityW, true);
    activity.appendChild(
      makeTokenText(
        "Recent Activity",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    activity.appendChild(
      makeTokenText(
        "Your team's latest transactions",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var acts = [
      {
        initials: "AJ",
        name: "Alice Johnson",
        action: "Completed a payment",
        time: "2 minutes ago",
      },
      {
        initials: "BS",
        name: "Bob Smith",
        action: "Requested a refund",
        time: "1 hour ago",
      },
      {
        initials: "CL",
        name: "Carol Lee",
        action: "Upgraded to Pro",
        time: "Yesterday",
      },
    ];
    for (var ai = 0; ai < acts.length; ai++) {
      var act = makeFrame("Activity", "HORIZONTAL", 10);
      act.layoutAlign = "STRETCH";
      act.fills = [];
      act.counterAxisAlignItems = "MIN";
      act.appendChild(avatarCircle(28, acts[ai].initials, 10));
      var actText = makeFrame("Text", "VERTICAL", 1);
      actText.fills = [];
      actText.appendChild(
        makeTokenText(
          acts[ai].name,
          11,
          uiMediumStyle,
          "foreground",
          varMap,
          "Name",
          uiMediumFamily,
        ),
      );
      actText.appendChild(
        makeTokenText(
          acts[ai].action,
          10,
          "Regular",
          "muted-foreground",
          varMap,
          "Action",
          sansFamily,
        ),
      );
      actText.appendChild(
        makeTokenText(
          acts[ai].time,
          9,
          "Regular",
          "muted-foreground",
          varMap,
          "Time",
          sansFamily,
        ),
      );
      act.appendChild(actText);
      activity.appendChild(act);
    }
    chartRow.appendChild(activity);
    content.appendChild(chartRow);

    // Transactions table
    var txCard = appCard("Latest Transactions", 0, true);
    txCard.layoutAlign = "STRETCH";
    txCard.appendChild(
      makeTokenText(
        "Latest Transactions",
        13,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    txCard.appendChild(
      makeTokenText(
        "Manage your latest payments and refunds",
        10,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    var table = makeFrame("Table", "VERTICAL", 0);
    table.layoutAlign = "STRETCH";
    table.fills = [];
    table.cornerRadius = rad(1.2);
    table.clipsContent = true;
    table.strokes = tokenPaint("border", varMap);
    table.strokeWeight = 1;
    table.strokeAlign = "INSIDE";

    var txInner = innerW - 32;
    var colCustomer = Math.round(txInner * 0.4);
    var colStatus = Math.round(txInner * 0.18);
    var colMethod = Math.round(txInner * 0.18);
    var colAmount = txInner - colCustomer - colStatus - colMethod;

    function tableCell(
      text: string,
      cellW: number,
      header: boolean,
      alignRight: boolean,
    ) {
      var cell = makeFrame("Cell", "HORIZONTAL", 0);
      cell.resize(cellW, 1);
      cell.primaryAxisSizingMode = "FIXED";
      cell.counterAxisSizingMode = "AUTO";
      cell.counterAxisAlignItems = "CENTER";
      cell.primaryAxisAlignItems = alignRight ? "MAX" : "MIN";
      cell.fills = [];
      cell.appendChild(
        makeTokenText(
          text,
          11,
          header ? uiMediumStyle : "Regular",
          header ? "muted-foreground" : "foreground",
          varMap,
          "Text",
          header ? uiMediumFamily : sansFamily,
        ),
      );
      return cell;
    }

    function tableRow(cells: string[], header: boolean, bg: Paint[] | null) {
      var row = makeFrame("Row", "HORIZONTAL", 0, 10, 8);
      row.layoutAlign = "STRETCH";
      row.counterAxisAlignItems = "CENTER";
      if (bg && bg.length) row.fills = bg;
      row.strokes = tokenPaint("border", varMap);
      row.strokeWeight = 1;
      row.strokeAlign = "INSIDE";
      row.strokeTopWeight = 0;
      row.strokeLeftWeight = 0;
      row.strokeRightWeight = 0;
      row.strokeBottomWeight = header ? 0 : 1;
      row.appendChild(tableCell(cells[0], colCustomer, header, false));
      row.appendChild(tableCell(cells[1], colStatus, header, false));
      row.appendChild(tableCell(cells[2], colMethod, header, false));
      row.appendChild(tableCell(cells[3], colAmount, header, true));
      return row;
    }

    table.appendChild(
      tableRow(
        ["Customer", "Status", "Method", "Amount"],
        true,
        tokenPaint("muted", varMap),
      ),
    );
    var txRows = [
      ["Alice Johnson", "Paid", "Card", "$250.00"],
      ["Bob Smith", "Pending", "Transfer", "$120.00"],
      ["Carol Lee", "Refunded", "Card", "$80.00"],
      ["David Kim", "Paid", "Wallet", "$340.00"],
    ];
    for (var ti = 0; ti < txRows.length; ti++) {
      table.appendChild(tableRow(txRows[ti], false, null));
    }
    txCard.appendChild(table);
    content.appendChild(txCard);

    return screen;
  }

  function buildChatScreen(width: number): FrameNode {
    var screen = appSurface("AI Chat", width);
    var body = makeFrame("Body", "HORIZONTAL", 0);
    body.resize(width, 1);
    body.primaryAxisSizingMode = "FIXED";
    body.counterAxisSizingMode = "AUTO";
    body.counterAxisAlignItems = "MIN";
    body.fills = [];
    screen.appendChild(body);

    // Conversations sidebar
    var sidebar = makeFrame("Conversations", "VERTICAL", 14, 14, 18);
    sidebar.resize(252, 1);
    sidebar.primaryAxisSizingMode = "AUTO";
    sidebar.counterAxisSizingMode = "FIXED";
    sidebar.layoutAlign = "STRETCH";
    sidebar.counterAxisAlignItems = "MIN";
    sidebar.fills = tokenPaint("sidebar", varMap);
    sidebar.strokes = tokenPaint("sidebar-border", varMap);
    sidebar.strokeWeight = 1;
    sidebar.strokeAlign = "INSIDE";
    sidebar.strokeTopWeight = 0;
    sidebar.strokeBottomWeight = 0;
    sidebar.strokeLeftWeight = 0;
    sidebar.strokeRightWeight = 1;

    var chatBrand = makeFrame("Brand", "HORIZONTAL", 8);
    chatBrand.layoutAlign = "STRETCH";
    chatBrand.fills = [];
    chatBrand.counterAxisAlignItems = "CENTER";
    chatBrand.appendChild(brandMark(28, 12));
    chatBrand.appendChild(
      makeTokenText(
        "Iroha AI",
        14,
        sansSemiboldStyle,
        "sidebar-foreground",
        varMap,
        "Name",
        sansSemiboldFamily,
      ),
    );
    sidebar.appendChild(chatBrand);
    var newChat = wideButton("New chat", true);
    sidebar.appendChild(newChat);
    var todayLabel = makeTokenText(
      "TODAY",
      10,
      uiMediumStyle,
      "muted-foreground",
      varMap,
      "Section",
      uiMediumFamily,
    );
    todayLabel.letterSpacing = { unit: "PIXELS", value: 0.6 };
    sidebar.appendChild(todayLabel);
    var convos = [
      "Design system audit",
      "Button spacing issue",
      "Ship landing page",
      "Color contrast review",
    ];
    for (var ci = 0; ci < convos.length; ci++) {
      var convo = makeFrame("Conversation", "HORIZONTAL", 8, 10, 8);
      convo.layoutAlign = "STRETCH";
      convo.counterAxisAlignItems = "CENTER";
      convo.cornerRadius = rad(1.4);
      convo.fills = ci === 0 ? tokenPaint("sidebar-accent", varMap) : [];
      convo.appendChild(
        makeBox(
          "Dot",
          8,
          8,
          ci === 0
            ? tokenPaint("primary", varMap)
            : fade(tokenPaint("muted-foreground", varMap), 0.4),
          4,
        ),
      );
      convo.appendChild(
        makeTokenText(
          convos[ci],
          12,
          ci === 0 ? uiMediumStyle : "Regular",
          ci === 0 ? "sidebar-accent-foreground" : "sidebar-foreground",
          varMap,
          "Label",
          ci === 0 ? uiMediumFamily : sansFamily,
        ),
      );
      sidebar.appendChild(convo);
    }
    body.appendChild(sidebar);

    // Chat main
    var main = makeFrame("Main", "VERTICAL", 0);
    main.layoutGrow = 1;
    main.primaryAxisSizingMode = "AUTO";
    main.counterAxisSizingMode = "AUTO";
    main.counterAxisAlignItems = "MIN";
    main.fills = [];
    body.appendChild(main);

    var chatHeader = makeFrame("Header", "HORIZONTAL", 10, 20, 14);
    chatHeader.layoutAlign = "STRETCH";
    chatHeader.counterAxisAlignItems = "CENTER";
    chatHeader.fills = tokenPaint("background", varMap);
    chatHeader.strokes = tokenPaint("border", varMap);
    chatHeader.strokeWeight = 1;
    chatHeader.strokeAlign = "INSIDE";
    chatHeader.strokeTopWeight = 0;
    chatHeader.strokeLeftWeight = 0;
    chatHeader.strokeRightWeight = 0;
    chatHeader.strokeBottomWeight = 1;
    var chatTitles = makeFrame("Titles", "VERTICAL", 1);
    chatTitles.fills = [];
    chatTitles.appendChild(
      makeTokenText(
        "Design system audit",
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    chatTitles.appendChild(
      makeTokenText(
        "Reviewing tokens, components and accessibility",
        11,
        "Regular",
        "muted-foreground",
        varMap,
        "Subtitle",
        sansFamily,
      ),
    );
    chatHeader.appendChild(chatTitles);
    var chatSpacer = makeFrame("Spacer", "HORIZONTAL", 0);
    chatSpacer.fills = [];
    chatSpacer.layoutGrow = 1;
    chatHeader.appendChild(chatSpacer);
    chatHeader.appendChild(
      pill("Claude Sonnet", "secondary", "secondary-foreground"),
    );
    main.appendChild(chatHeader);

    var messages = makeFrame("Messages", "VERTICAL", 16, 24, 24);
    messages.layoutAlign = "STRETCH";
    messages.counterAxisAlignItems = "MIN";
    messages.fills = tokenPaint("background", varMap);
    messages.appendChild(
      bubble("Can you audit my design system for consistency?", true, 380),
    );
    messages.appendChild(
      bubble(
        "I reviewed the color tokens, typography and component states. The system is consistent overall — I found three contrast issues in muted text and one missing focus ring.",
        false,
        520,
      ),
    );

    var codeRow = makeFrame("Code message", "HORIZONTAL", 8);
    codeRow.layoutAlign = "STRETCH";
    codeRow.fills = [];
    codeRow.primaryAxisAlignItems = "MIN";
    codeRow.counterAxisAlignItems = "MIN";
    codeRow.appendChild(avatarCircle(28, "IR", 10));
    var codeBubble = makeFrame("Code", "VERTICAL", 4, 14, 12);
    codeBubble.cornerRadius = rad(1.8);
    codeBubble.fills = tokenPaint("foreground", varMap);
    codeBubble.appendChild(
      makeTokenText(
        "token contrast",
        10,
        uiMediumStyle,
        "background",
        varMap,
        "Label",
        uiMediumFamily,
      ),
    );
    codeBubble.appendChild(
      makeTokenText(
        "--muted-foreground  →  #737373",
        11,
        "Regular",
        "background",
        varMap,
        "Code",
        "Source Code Pro",
      ),
    );
    codeBubble.appendChild(
      makeTokenText(
        "recommended        →  #525252",
        11,
        "Regular",
        "background",
        varMap,
        "Code",
        "Source Code Pro",
      ),
    );
    codeRow.appendChild(codeBubble);
    messages.appendChild(codeRow);
    messages.appendChild(
      bubble(
        "Want me to update the tokens and regenerate the documentation?",
        false,
        520,
      ),
    );
    main.appendChild(messages);

    var composer = makeFrame("Composer", "HORIZONTAL", 8, 24, 16);
    composer.layoutAlign = "STRETCH";
    composer.counterAxisAlignItems = "CENTER";
    composer.fills = tokenPaint("background", varMap);
    composer.strokes = tokenPaint("border", varMap);
    composer.strokeWeight = 1;
    composer.strokeAlign = "INSIDE";
    composer.strokeTopWeight = 1;
    composer.strokeLeftWeight = 0;
    composer.strokeRightWeight = 0;
    composer.strokeBottomWeight = 0;
    var composerInput = makeFrame("Input", "HORIZONTAL", 0, 14, 0);
    composerInput.layoutGrow = 1;
    composerInput.counterAxisSizingMode = "FIXED";
    composerInput.resize(200, 40);
    composerInput.primaryAxisSizingMode = "AUTO";
    composerInput.counterAxisAlignItems = "CENTER";
    composerInput.cornerRadius = rad(1.8);
    composerInput.fills = tokenPaint("muted", varMap);
    composerInput.appendChild(
      makeTokenText(
        "Ask Iroha AI anything…",
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Placeholder",
        sansFamily,
      ),
    );
    composer.appendChild(composerInput);
    var send = makeFrame("Send", "HORIZONTAL", 0);
    send.resize(40, 40);
    send.primaryAxisSizingMode = "FIXED";
    send.counterAxisSizingMode = "FIXED";
    send.primaryAxisAlignItems = "CENTER";
    send.counterAxisAlignItems = "CENTER";
    send.cornerRadius = rad(1.8);
    send.fills = tokenPaint("primary", varMap);
    send.appendChild(
      makeIcon("chevron-right", tokenHex("primary-foreground", "#FFFFFF"), 18),
    );
    composer.appendChild(send);
    main.appendChild(composer);

    return screen;
  }
  function appBlock(
    title: string,
    description: string,
    screen: FrameNode,
  ): FrameNode {
    var wrap = makeFrame("Application · " + title, "VERTICAL", 12);
    wrap.fills = [];
    var head = makeFrame("Header", "VERTICAL", 2);
    head.fills = [];
    head.appendChild(
      makeTokenText(
        title,
        16,
        sansSemiboldStyle,
        "foreground",
        varMap,
        "Title",
        sansSemiboldFamily,
      ),
    );
    head.appendChild(
      makeTokenText(
        description,
        12,
        "Regular",
        "muted-foreground",
        varMap,
        "Description",
        sansFamily,
      ),
    );
    wrap.appendChild(head);
    wrap.appendChild(screen);
    return wrap;
  }
  return {
    appSurface: appSurface,
    brandMark: brandMark,
    appCard: appCard,
    buildLandingScreen: buildLandingScreen,
    buildDashboardScreen: buildDashboardScreen,
    buildChatScreen: buildChatScreen,
    appBlock: appBlock,
  };
}
