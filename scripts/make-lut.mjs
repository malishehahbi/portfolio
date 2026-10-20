// Writes a real .cube 3D LUT for the live grade on the page.
// Teal shadows, amber highlights: the two colours of Safranbolu.
import { writeFileSync, mkdirSync } from 'node:fs'

const SIZE = 17

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v)
const mix = (a, b, t) => a + (b - a) * t

function grade(r, g, b) {
	// mild contrast around the 0.5 pivot
	let R = (r - 0.5) * 1.1 + 0.5
	let G = (g - 0.5) * 1.1 + 0.5
	let B = (b - 0.5) * 1.1 + 0.5

	const luma = 0.2126 * R + 0.7152 * G + 0.0722 * B

	// shadows drift to the verdigris of the copper workshops
	const shadow = Math.pow(1 - clamp(luma), 3)
	R += -0.022 * shadow
	G += 0.014 * shadow
	B += 0.034 * shadow

	// highlights drift to the amber of the tiled roofs
	const high = Math.pow(clamp(luma), 3)
	R += 0.055 * high
	G += 0.02 * high
	B += -0.032 * high

	// a little more separation in the midtones
	const sat = 1.12
	R = mix(luma, R, sat)
	G = mix(luma, G, sat)
	B = mix(luma, B, sat)

	// soft shoulder so the sky does not clip flat
	const shoulder = (v) => (v > 0.86 ? 0.86 + (v - 0.86) / (1 + (v - 0.86) * 3.2) : v)

	return [clamp(shoulder(R)), clamp(shoulder(G)), clamp(shoulder(B))]
}

const lines = ['TITLE "Safranbolu — teal and amber"', `LUT_3D_SIZE ${SIZE}`, 'DOMAIN_MIN 0 0 0', 'DOMAIN_MAX 1 1 1', '']
for (let bi = 0; bi < SIZE; bi++) {
	for (let gi = 0; gi < SIZE; gi++) {
		for (let ri = 0; ri < SIZE; ri++) {
			const [R, G, B] = grade(ri / (SIZE - 1), gi / (SIZE - 1), bi / (SIZE - 1))
			lines.push(`${R.toFixed(6)} ${G.toFixed(6)} ${B.toFixed(6)}`)
		}
	}
}

mkdirSync('static/luts', { recursive: true })
writeFileSync('static/luts/safranbolu-teal-amber.cube', lines.join('\n') + '\n')
console.log('wrote static/luts/safranbolu-teal-amber.cube', lines.length, 'lines')
