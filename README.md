# @kmamal/lil-gui

The [lil-gui](https://lil-gui.georgealways.com/) API for Node.js, in SDL windows through [`@kmamal/sdl`](https://github.com/kmamal/node-sdl).
It is a reimplementation, not a port: each root `new GUI()` opens its own window, drawn with [`@napi-rs/canvas`](https://github.com/Brooooooklyn/canvas) and presented with `window.render()`.
Folders share their root's window.
The window is sized to its content and scrolls when the content does not fit.

```sh
npm install @kmamal/lil-gui
```

```js
import GUI from '@kmamal/lil-gui'

const params = { speed: 1, color: '#ff0000', visible: true, mode: 'fast' }

const gui = new GUI({ title: 'Settings' })
gui.add(params, 'speed', 0, 10).onChange((value) => { console.log(value) })
gui.addColor(params, 'color')
gui.add(params, 'visible')
gui.add(params, 'mode', [ 'fast', 'slow' ])
```

The classes, methods, options and callbacks follow lil-gui 0.21, so its [API documentation](https://lil-gui.georgealways.com/#API) applies.
Sliders, number fields (drag or type, arrow keys, shift/alt multipliers), text fields (selection, clipboard), checkboxes, buttons, dropdowns and a color picker all respond to SDL mouse and keyboard events.

## Differences from lil-gui

* There is no DOM: `domElement` only has a `style` whose `display` and `visibility` show or hide that GUI or controller.
  Setting any other style property throws, and the other DOM members, like `$children` or `$input`, do not exist.
* The `container` option throws, `injectStyles` and `touchStyles` are ignored, and `autoPlace: false` skips the window.
* The `x` and `y` options place the window, otherwise it opens in the top right of the primary display.
* `openAnimated()` opens without an animation.

## Windows

* Under i3 the window is made floating through `i3-msg` when `I3SOCK` is set.
* GUI windows keep the process alive, like any SDL window, and `GUI.destroyAll()` closes all of them.
* Without a display `new GUI()` logs a warning and the controls still work, they are just not shown.
* `GUI.backend` can be replaced to supply another window or canvas implementation, as the tests do.

[`@kmamal/three`](https://github.com/kmamal/three.js) re-exports this package as `@kmamal/three/addons/libs/lil-gui.module.js`, so the three.js examples use it unchanged.
