import { parse, stringify } from 'yaml';
import { marked } from 'marked';

export interface ConfigNode {
	key: string;
	path: string;
	id: string;
	description?: string;
	hasDefault: boolean;
	defaultInline?: string;
	defaultBlock?: string;
	type?: string;
	since?: string;
	values?: string[];
	callouts: { type: 'note' | 'tip' | 'caution' | 'danger'; html: string }[];
	example?: string;
	children: ConfigNode[];
}

const files = import.meta.glob('/src/data/configs/**/*.yml', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const md = (s: string) => marked.parse(String(s), { async: false }) as string;
const mdInline = (s: string) => marked.parseInline(String(s), { async: false }) as string;

function slug(s: string) {
	return s
		.replace(/[^A-Za-z0-9_.-]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

function formatScalar(v: unknown): string {
	if (typeof v === 'string') {
		return v === '' ? '""' : stringify(v, { lineWidth: 0 }).trimEnd();
	}
	return String(v);
}

function build(key: string, raw: any, parentPath: string, prefix: string): ConfigNode {
	const path = parentPath ? `${parentPath}.${key}` : key;
	const node: ConfigNode = {
		key,
		path,
		id: (prefix ? prefix + '.' : '') + slug(path),
		hasDefault: false,
		callouts: [],
		children: [],
	};
	if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
		node.hasDefault = true;
		raw = { _default: raw };
	}
	for (const [k, v] of Object.entries(raw)) {
		if (!k.startsWith('_')) {
			node.children.push(build(k, v, path, prefix));
			continue;
		}
		switch (k) {
			case '_description':
				node.description = md(v as string);
				break;
			case '_default':
				node.hasDefault = true;
				if (v !== null && typeof v === 'object') {
					if (Array.isArray(v) && v.length === 0) node.defaultInline = '[ ]';
					else node.defaultBlock = stringify(v, { lineWidth: 0 }).trimEnd();
				} else {
					node.defaultInline = v === null ? '' : formatScalar(v);
				}
				break;
			case '_type':
				node.type = String(v);
				break;
			case '_since':
				node.since = String(v);
				break;
			case '_values':
				node.values = (v as unknown[]).map((x) => mdInline(String(x)));
				break;
			case '_note':
			case '_tip':
			case '_caution':
			case '_danger':
				node.callouts.push({ type: k.slice(1) as any, html: md(v as string) });
				break;
			case '_example':
				node.example = typeof v === 'string' ? v.trimEnd() : stringify(v, { lineWidth: 0 }).trimEnd();
				break;
		}
	}
	return node;
}

export function loadConfig(file: string, prefix = ''): ConfigNode[] {
	const src = files[`/src/data/configs/${file}.yml`];
	if (src === undefined) throw new Error(`ConfigViewer: no data file src/data/configs/${file}.yml`);
	const data = parse(src) ?? {};
	return Object.entries(data).map(([k, v]) => build(k, v, '', prefix));
}
