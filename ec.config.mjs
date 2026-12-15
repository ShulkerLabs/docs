import fs from 'node:fs';
import path from 'node:path';
import { defineEcConfig, ExpressiveCodeTheme } from '@astrojs/starlight/expressive-code';
import { themes } from './src/themes.mjs';

const loaded = new Map();
for (const t of themes) {
	if (loaded.has(t.code)) continue;
	loaded.set(
		t.code,
		t.code.endsWith('.json') ? ExpressiveCodeTheme.fromJSONString(fs.readFileSync(path.resolve(process.cwd(), t.code), 'utf8')) : t.code,
	);
}

export default defineEcConfig({
	themes: [...loaded.values()],
	themeCssSelector: (theme) => {
		const ids = themes.filter((t) => (t.code.endsWith('.json') ? t.code.includes(theme.name) : t.code === theme.name)).map((t) => t.id);
		return ids.map((id) => `[data-palette='${id}']`).join(', ');
	},
	useStarlightDarkModeSwitch: false,
	useStarlightUiThemeColors: false,
	useDarkModeMediaQuery: false,
	styleOverrides: {
		borderRadius: '0.375rem',
	},
});
