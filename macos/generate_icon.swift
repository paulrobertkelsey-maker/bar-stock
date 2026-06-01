import AppKit

let grid = 32
let cell = 32
let canvasSize = grid * cell

func color(_ hex: UInt32) -> NSColor {
  let r = CGFloat((hex >> 16) & 0xFF) / 255.0
  let g = CGFloat((hex >> 8) & 0xFF) / 255.0
  let b = CGFloat(hex & 0xFF) / 255.0
  return NSColor(red: r, green: g, blue: b, alpha: 1.0)
}

let bgTop = color(0x0B1624)
let bgBottom = color(0x17314A)
let pixelDark = color(0x0A1220)
let glassOutline = color(0xEAF5FF)
let glassShine = color(0xC7DEEF)
let liquid = color(0x5CCF86)
let liquidDeep = color(0x43A969)
let olive = color(0x9DC65A)
let pimento = color(0xC53D3F)
let toothpick = color(0xE7C184)

let image = NSImage(size: NSSize(width: canvasSize, height: canvasSize))
image.lockFocus()
if let context = NSGraphicsContext.current {
  context.imageInterpolation = .none
}

func fillTop(_ x: Int, _ yTop: Int, _ w: Int = 1, _ h: Int = 1, _ c: NSColor) {
  c.setFill()
  let y = grid - yTop - h
  NSBezierPath(rect: NSRect(x: x * cell, y: y * cell, width: w * cell, height: h * cell)).fill()
}

for yTop in 0..<grid {
  let t = CGFloat(yTop) / CGFloat(grid - 1)
  let r = bgTop.redComponent + (bgBottom.redComponent - bgTop.redComponent) * t
  let g = bgTop.greenComponent + (bgBottom.greenComponent - bgTop.greenComponent) * t
  let b = bgTop.blueComponent + (bgBottom.blueComponent - bgTop.blueComponent) * t
  let rowColor = NSColor(red: r, green: g, blue: b, alpha: 1)
  fillTop(0, yTop, grid, 1, rowColor)
}

for y in 0..<grid {
  for x in 0..<grid where (x + y) % 5 == 0 {
    fillTop(x, y, 1, 1, pixelDark.withAlphaComponent(0.18))
  }
}

fillTop(2, 2, 28, 28, color(0x10263A).withAlphaComponent(0.30))

fillTop(7, 8, 18, 1, glassOutline)
fillTop(8, 9, 16, 1, glassShine)

for step in 1...8 {
  let y = 8 + step
  let left = 7 + step
  let right = 24 - step

  fillTop(left, y, 1, 1, glassOutline)
  fillTop(right, y, 1, 1, glassOutline)

  if right - left > 1 {
    let width = right - left - 1
    let fillColor = step <= 6 ? (step % 2 == 0 ? liquid : liquidDeep) : glassShine.withAlphaComponent(0.45)
    fillTop(left + 1, y, width, 1, fillColor)
  }
}

fillTop(15, 17, 2, 1, glassOutline)
fillTop(15, 18, 2, 7, glassOutline)
fillTop(12, 25, 8, 1, glassOutline)
fillTop(11, 26, 10, 1, glassOutline)

fillTop(16, 10, 6, 1, toothpick)
fillTop(18, 11, 2, 2, olive)
fillTop(19, 12, 1, 1, pimento)

fillTop(10, 6, 1, 1, glassOutline)
fillTop(9, 7, 3, 1, glassOutline)
fillTop(10, 8, 1, 1, glassOutline)

fillTop(22, 5, 1, 1, glassOutline)
fillTop(21, 6, 3, 1, glassOutline)
fillTop(22, 7, 1, 1, glassOutline)

image.unlockFocus()

guard
  let tiffData = image.tiffRepresentation,
  let bitmap = NSBitmapImageRep(data: tiffData),
  let pngData = bitmap.representation(using: .png, properties: [:])
else {
  fatalError("Unable to render icon image")
}

let outputURL = URL(fileURLWithPath: #filePath)
  .deletingLastPathComponent()
  .appendingPathComponent("AppIcon-1024.png")
try pngData.write(to: outputURL)
print("Wrote icon PNG: \(outputURL.path)")
