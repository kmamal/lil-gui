# @kmamal/lil-gui

Port of [lil-gui](https://github.com/georgealways/lil-gui) to Node.js.
Used for the examples of [`@kmamal/three`](https://github.com/kmamal/three).
Each gui is rendered in its own window.

## Example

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

## Differences from lil-gui

* There is no DOM: `domElement` only has a `style` whose `display` and `visibility` show or hide that GUI or controller.
  Setting any other style property throws, and the other DOM members, like `$children` or `$input`, do not exist.
* The `container` option throws, `injectStyles` and `touchStyles` are ignored, and `autoPlace: false` skips the window.
* The `x` and `y` options place the window, otherwise it opens in the top right of the primary display.
* `openAnimated()` opens without an animation.

## Windows

* The window is created as a utility window, so tiling window managers make it floating.

[`@kmamal/three`](https://github.com/kmamal/three.js) re-exports this package as `@kmamal/three/addons/libs/lil-gui.module.js`, so the three.js examples use it unchanged.
