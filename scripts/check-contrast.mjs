import { themes } from '../src/themes.mjs';

function lum(hex) {
	const n = hex.replace('#', '');
	const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255).map((v) =>
		v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
	);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
	const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
	return (x + 0.05) / (y + 0.05);
}

let failed = 0;
for (const t of themes) {
	const c = t.colors;
	const headerBg = t.base === 'dark' ? c.gray6 : (c.gray7 ?? c.gray6);
	const sidebarBg = t.base === 'dark' ? c.gray6 : c.black;
	const link = t.base === 'dark' ? c.accentHigh : c.accent;
	const pairs = [
		['body text on page', c.gray2, c.black, 7],
		['strong text on page', c.gray1, c.black, 7],
		['headings on page', c.white, c.black, 7],
		['secondary text on page', c.gray3, c.black, 4.5],
		['secondary text on header/sidebar', c.gray3, headerBg, 4.5],
		['body text on sidebar', c.gray2, sidebarBg, 4.5],
		['text on inline code', c.gray1, t.base === 'dark' ? c.gray5 : c.gray6, 4.5],
		['links on page', link, c.black, 4.5],
		['links on sidebar', link, sidebarBg, 4.5],
		t.base === 'dark'
			? ['current sidebar item', c.accentLow, c.accentHigh, 4.5]
			: ['current sidebar item', c.black, c.accent, 4.5],
		['config key on highlight', c.accentHigh, c.accentLow, 4.5],
		['config key on page', c.accentHigh, c.black, 4.5],
		['focus ring vs page', t.base === 'dark' ? c.accentHigh : c.accent, c.black, 3],
	];
	if (t.id.startsWith('high-contrast')) {
		pairs.push(['borders vs page', c.gray5, c.black, 3], ['secondary text on page (AAA)', c.gray3, c.black, 7]);
	}
	const rows = pairs.map(([label, fg, bg, min]) => {
		const r = contrast(fg, bg);
		const ok = r >= min;
		if (!ok) failed++;
		return `  ${ok ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)} (min ${min})  ${label}  ${fg} on ${bg}`;
	});
	console.log(`${t.label} [${t.id}]`);
	console.log(rows.filter((r) => r.includes('FAIL')).join('\n') || '  all pairs pass');
}
if (failed) {
	console.error(`\n${failed} contrast pair(s) below minimum.`);
	process.exit(1);
}
console.log('\nAll themes pass.');
