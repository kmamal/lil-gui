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

		clipboard: sdl.clipboard,

	}
}

const getDefaultBackend = () => {
	if (defaultBackend === null) { defaultBackend = createDefaultBackend() }

	return defaultBackend
}

export { getDefaultBackend }
