import { theme } from './theme.js'

const font = (bold = false, mono = false, italic = false) => `${italic ? 'italic ' : ''}${bold ? 'bold ' : ''}${theme.fontSize}px ${mono ? theme.fontFamilyMono : theme.fontFamily}`

const roundRect = (ctx, x, y, w, h, r = theme.widgetBorderRadius) => {
	const radius = Math.min(r, w / 2, h / 2)
	ctx.beginPath()
	ctx.moveTo(x + radius, y)
	ctx.lineTo(x + w - radius, y)
	ctx.arcTo(x + w, y, x + w, y + radius, radius)
	ctx.lineTo(x + w, y + h - radius)
	ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius)
	ctx.lineTo(x + radius, y + h)
	ctx.arcTo(x, y + h, x, y + h - radius, radius)
	ctx.lineTo(x, y + radius)
	ctx.arcTo(x, y, x + radius, y, radius)
	ctx.closePath()
}

const fillRoundRect = (ctx, x, y, w, h, color, r) => {
	roundRect(ctx, x, y, w, h, r)
	ctx.fillStyle = color
	ctx.fill()
}

const fitText = (ctx, text, maxWidth) => {
	if (maxWidth <= 0) { return '' }
	if (ctx.measureText(text).width <= maxWidth) { return text }

	let low = 0
	let high = text.length

	while (low < high) {
		const mid = (low + high + 1) >> 1

		if (ctx.measureText(`${text.slice(0, mid)}…`).width <= maxWidth) {
			low = mid
		}
		else {
			high = mid - 1
		}
	}

	return `${text.slice(0, low)}…`
}

const drawText = (ctx, text, x, y, color, align = 'left') => {
	ctx.fillStyle = color
	ctx.textAlign = align
	ctx.textBaseline = 'middle'
	ctx.fillText(text, x, y)
}

const contains = (rect, x, y) => x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export { font, roundRect, fillRoundRect, fitText, drawText, contains, clamp }
