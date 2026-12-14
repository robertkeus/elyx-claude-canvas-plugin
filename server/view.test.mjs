import assert from 'node:assert/strict'
import { test } from 'node:test'
import { viewSource } from './view.mjs'

const region = { importPath: 'screens/home.elyx', kind: 'frame', ref: 'homePage', x: 365.5, y: 522.14, w: 1074.5, h: 1357.56 }

test('the view frame is the region and clips to it', () => {
  const source = viewSource(region)
  assert.match(source, /width: 1074\.5px,\n {2}height: 1357\.56px,\n {2}overflow: \.clip,/)
})

test('the layer is shifted so the region starts at the view origin', () => {
  const source = viewSource(region)
  assert.match(source, /^import "screens\/home\.elyx" as Source$/m)
  assert.match(source, /inner = frame : Source\.homePage \{\n {4}left: -365\.5px,\n {4}top: -522\.14px\n/)
})

test('a region at the origin shifts by nothing', () => {
  const source = viewSource({ ...region, x: 0, y: 0 })
  assert.match(source, /left: 0px,\n {4}top: 0px/)
})
