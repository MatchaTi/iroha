// Documentation sections that assemble the generated component sets.

import { bindFieldProperties, makeComponentSet } from "../../lib/components";
import { makeFrame, makeSectionFrame } from "../../lib/nodes";
import { createFormComponents } from "../components/forms";
import { createUiKit } from "../ui-kit";
import type { ImportContext } from "../types";

export function buildFormsSection(ctx: ImportContext): void {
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
    buildSelectComponent,
  } = createFormComponents(kit);
  // ── Section: Form controls ──
  var secForms = makeSectionFrame(
    "Components · Forms",
    "Form Controls",
    "Inputs, labels, selection controls, and select menus",
  );
  var formWrap = makeFrame("Components", "VERTICAL", 32);
  formWrap.fills = [];
  var inputSet = makeComponentSet(
    "Input",
    [
      {
        name: "State=Default",
        build: function () {
          return buildInputComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildInputComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildInputComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildInputComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(inputSet, "Email", "We'll never share your email.");
  addSetBlock(formWrap, "Input", inputSet);
  var textareaSet = makeComponentSet(
    "Textarea",
    [
      {
        name: "State=Default",
        build: function () {
          return buildTextareaComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildTextareaComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildTextareaComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildTextareaComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(
    textareaSet,
    "Message",
    "You can write up to 500 characters.",
  );
  addSetBlock(formWrap, "Textarea", textareaSet);
  addSetBlock(
    formWrap,
    "Label",
    makeComponentSet(
      "Label",
      [
        {
          name: "State=Default",
          build: function () {
            return buildLabelComponent("Default");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildLabelComponent("Disabled");
          },
        },
      ],
      2,
    ),
  );
  addSetBlock(
    formWrap,
    "Checkbox",
    makeComponentSet(
      "Checkbox",
      [
        {
          name: "State=Unchecked",
          build: function () {
            return buildCheckboxComponent("Unchecked");
          },
        },
        {
          name: "State=Checked",
          build: function () {
            return buildCheckboxComponent("Checked");
          },
        },
        {
          name: "State=Indeterminate",
          build: function () {
            return buildCheckboxComponent("Indeterminate");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildCheckboxComponent("Disabled");
          },
        },
      ],
      4,
    ),
  );
  addSetBlock(
    formWrap,
    "Radio Group",
    makeComponentSet(
      "Radio Group",
      [
        {
          name: "State=Unselected",
          build: function () {
            return buildRadioComponent("Unselected");
          },
        },
        {
          name: "State=Selected",
          build: function () {
            return buildRadioComponent("Selected");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildRadioComponent("Disabled");
          },
        },
      ],
      3,
    ),
  );
  addSetBlock(
    formWrap,
    "Switch",
    makeComponentSet(
      "Switch",
      [
        {
          name: "State=Off",
          build: function () {
            return buildSwitchComponent("Off");
          },
        },
        {
          name: "State=On",
          build: function () {
            return buildSwitchComponent("On");
          },
        },
        {
          name: "State=Disabled",
          build: function () {
            return buildSwitchComponent("Disabled");
          },
        },
      ],
      3,
    ),
  );
  var selectSet = makeComponentSet(
    "Select",
    [
      {
        name: "State=Default",
        build: function () {
          return buildSelectComponent("Default");
        },
      },
      {
        name: "State=Focus",
        build: function () {
          return buildSelectComponent("Focus");
        },
      },
      {
        name: "State=Invalid",
        build: function () {
          return buildSelectComponent("Invalid");
        },
      },
      {
        name: "State=Disabled",
        build: function () {
          return buildSelectComponent("Disabled");
        },
      },
    ],
    2,
  );
  bindFieldProperties(selectSet, "Country", "Select the country for shipping.");
  addSetBlock(formWrap, "Select", selectSet);
  secForms.appendChild(formWrap);
  root.appendChild(secForms);
}
