export type Lut3D = {
	size: number;
	/** RGBA bytes, red varying fastest, then green, then blue (the .cube order). */
	data: Uint8Array;
};

/** Parse a .cube 3D LUT file. Only the standard header and RGB triples are used. */
export function parseCube(text: string): Lut3D {
	let size = 0;
	const values: number[] = [];

	for (const rawLine of text.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (!line || line.startsWith('#')) continue;
		if (line.startsWith('TITLE') || line.startsWith('DOMAIN_')) continue;
		if (line.startsWith('LUT_3D_SIZE')) {
			size = Number.parseInt(line.split(/\s+/)[1], 10);
			continue;
		}
		if (line.startsWith('LUT_1D_SIZE')) continue;
		const parts = line.split(/\s+/).map(Number);
		if (parts.length >= 3 && parts.every((n) => Number.isFinite(n))) {
			values.push(parts[0], parts[1], parts[2]);
		}
	}

	if (!size || values.length < size * size * size * 3) {
		throw new Error('Not a usable .cube 3D LUT');
	}

	const data = new Uint8Array(size * size * size * 4);
	for (let i = 0; i < size * size * size; i++) {
		data[i * 4 + 0] = Math.round(Math.min(1, Math.max(0, values[i * 3 + 0])) * 255);
		data[i * 4 + 1] = Math.round(Math.min(1, Math.max(0, values[i * 3 + 1])) * 255);
		data[i * 4 + 2] = Math.round(Math.min(1, Math.max(0, values[i * 3 + 2])) * 255);
		data[i * 4 + 3] = 255;
	}

	return { size, data };
}

/** The response of one channel through the LUT, sampled at `steps` points. */
export function channelCurve(lut: Lut3D, channel: 0 | 1 | 2, steps = 64): number[] {
	const { size, data } = lut;
	const out: number[] = [];
	for (let i = 0; i < steps; i++) {
		const t = i / (steps - 1);
		// walk the neutral axis of the cube: r = g = b = t
		const idx = Math.round(t * (size - 1));
		const p = (idx * size + idx) * size + idx;
		out.push(data[p * 4 + channel] / 255);
	}
	return out;
}
