// The CLI can only render a whole layer, and a screen at 16x would be enormous. So a
// throwaway frame shows one region of the layer, and the engine draws just that at the
// exact zoom: sharp at any scale, for the cost of one screenful of pixels.
//
// The frame must clip. Frames default to `overflow: .visible`, and then the render takes
// the bounds of everything inside, so a zoomed tile of a long page came back as the whole
// page at that zoom: seconds per tile instead of a fraction of one.
export const viewSource = ({ importPath, kind, ref, x, y, w, h }) => `import "${importPath}" as Source

view = frame {
  left: 0px,
  top: 0px,
  width: ${w}px,
  height: ${h}px,
  overflow: .clip,
  children: inner,

  inner = ${kind} : Source.${ref} {
    left: ${-x}px,
    top: ${-y}px
  }
}
`
