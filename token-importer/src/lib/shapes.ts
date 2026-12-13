// Small shape helpers.

export function makeBox(
  name: string,
  width: number,
  height: number,
  paints: Paint[],
  radius?: number,
  strokes?: Paint[],
): RectangleNode {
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

export function makeCircle(
  name: string,
  size: number,
  paints: Paint[],
  strokes?: Paint[],
): EllipseNode {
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
