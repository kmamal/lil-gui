# @kmamal/lil-gui

Port of [lil-gui](https://github.com/georgealways/lil-gui) to Node.js.
Used for the examples of [`@kmamal/three`](https://github.com/kmamal/three).
Each gui is rendered in a child window of an `@kmamal/sdl` window.

## Example

```js
import sdl from '@kmamal/sdl'
import GUI from '@kmamal/lil-gui'

const window = sdl.video.createWindow({ title: 'Main' })
const params = { speed: 1, color: '#ff0000', visible: true, mode: 'fast' }

const gui = new GUI({ container: window, title: 'Settings' })
gui.add(params, 'speed', 0, 10).onChange((value) => { console.log(value) })
gui.addColor(params, 'color')
gui.add(params, 'visible')
gui.add(params, 'mode', [ 'fast', 'slow' ])
```

The classes, methods, options and callbacks follow lil-gui 0.21, so its [API documentation](https://lil-gui.georgealways.com/#API) applies.

## Differences from lil-gui

* There is no DOM: `domElement` only has a `style` whose `display` and `visibility` show or hide that GUI or controller.
  Setting any other style property throws, and the other DOM members, like `$children` or `$input`, do not exist.
* The `container` option takes the SDL window that the gui attaches to, and defaults to `GUI.container`.
  One of them is required unless `autoPlace` is `false`, which skips the window.
* `injectStyles` and `touchStyles` are ignored.
* The `x` and `y` options place the window, otherwise it opens in the top right of the container.
* `openAnimated()` opens without an animation.

## Windows

* The window is a child of the container, so it stays above it, also when the container is fullscreen, and is hidden, shown and destroyed along with it.
* It is also created as a utility window, so tiling window managers make it floating.

[`@kmamal/three`](https://github.com/kmamal/three.js) re-exports this package as `@kmamal/three/addons/libs/lil-gui.module.js`, and sets `GUI.container` to the window of the example, so the three.js examples use it unchanged.
