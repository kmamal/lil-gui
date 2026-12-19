import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
let defaultBackend = null

const createDefaultBackend = () => {
	const sdl = require('@kmamal/sdl')
	const { createCanvas } = require('@napi-rs/canvas')
	return {

		createCanvas (width, height) {
			return createCanvas(width, height)
		},

		createWindow (options) {
			return sdl.video.createWindow(options)
		},

		getDisplayBounds () {
			const display = sdl.video.displays[0]
			return display ? display.geometry : { x: 0, y: 0, width: 1920, height: 1080 }
		},

		clipboard: sdl.clipboard,

	}
}

const getDefaultBackend = () => {
	if (defaultBackend === null) { defaultBackend = createDefaultBackend() }

	return defaultBackend
}

export { getDefaultBackend }
