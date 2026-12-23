export interface ColorDef {
	id: string;
	label: string;
	/** Text/highlight color in light theme. */
	fg: string;
	bg: string;
	/** Text/highlight color in dark theme. */
	fgDark: string;
	bgDark: string;
	/** Text color for bold text, in light / dark theme. */
	fgBold: string;
	fgBoldDark: string;
}

/** The "Notion" scheme: Notion's text (normal and bold variants) and background
 *  color palettes (9 colors + default), for both light and dark mode. These are
 *  also the source of truth for the static `--nst-fg-*`/`--nst-hl-*` defaults
 *  hand-written into styles.css — keep the two in sync if either changes.
 *  Every scheme uses the same ids/labels in the same order. */
export const NOTION_COLORS: ColorDef[] = [
	{ id: "gray", label: "Gray", fg: "#888784", bg: "#F1F1EF", fgDark: "#8F8F8F", bgDark: "#2F2F2F", fgBold: "#787774", fgBoldDark: "#9B9B9B" },
	{ id: "brown", label: "Brown", fg: "#976D57", bg: "#F3EEEE", fgDark: "#B28773", bgDark: "#46332A", fgBold: "#976D57", fgBoldDark: "#B28773" },
	{ id: "orange", label: "Orange", fg: "#D1873F", bg: "#F8ECDF", fgDark: "#AD774D", bgDark: "#573C27", fgBold: "#CC782F", fgBoldDark: "#BD8052" },
	{ id: "yellow", label: "Yellow", fg: "#C29343", bg: "#FAF3DE", fgDark: "#C29A56", bgDark: "#53442C", fgBold: "#C29343", fgBoldDark: "#C29A56" },
	{ id: "green", label: "Green", fg: "#679176", bg: "#EEF3EC", fgDark: "#5C8C6B", bgDark: "#2A3C31", fgBold: "#548164", fgBoldDark: "#659C75" },
	{ id: "blue", label: "Blue", fg: "#487CA5", bg: "#E9F3F7", fgDark: "#6786C4", bgDark: "#1E394C", fgBold: "#487CA5", fgBoldDark: "#6786C4" },
	{ id: "purple", label: "Purple", fg: "#8A67AB", bg: "#EDE5F5", fgDark: "#956ACD", bgDark: "#3A2E47", fgBold: "#8A67AB", fgBoldDark: "#956ACD" },
	{ id: "pink", label: "Pink", fg: "#B75D8F", bg: "#F8F1F5", fgDark: "#B85A8C", bgDark: "#492E3B", fgBold: "#B35488", fgBoldDark: "#C25F94" },
	{ id: "red", label: "Red", fg: "#C4554D", bg: "#FAECEC", fgDark: "#CF5D57", bgDark: "#4D302B", fgBold: "#C4554D", fgBoldDark: "#CF5D57" },
];

/** Apple-style colors: text in the color itself; highlights as a solid pale
 *  tint of it in light mode and a translucent one (15% alpha) in dark mode. No
 *  separate bold variant — bold text uses the same color. Mirrored by the
 *  `body.nst-scheme-apple` block in styles.css — keep the two in sync. */
export const APPLE_COLORS: ColorDef[] = [
	{ id: "gray", label: "Gray", fg: "#A0A0A0", bg: "#F0F0F0", fgDark: "#B3B3B3", bgDark: "#B3B3B326", fgBold: "#A0A0A0", fgBoldDark: "#B3B3B3" },
	{ id: "brown", label: "Brown", fg: "#795749", bg: "#E7E0DE", fgDark: "#94796D", bgDark: "#94796D26", fgBold: "#795749", fgBoldDark: "#94796D" },
	{ id: "orange", label: "Orange", fg: "#EA7701", bg: "#FEE8D4", fgDark: "#EE9234", bgDark: "#EE923426", fgBold: "#EA7701", fgBoldDark: "#EE9234" },
	{ id: "yellow", label: "Yellow", fg: "#F6C94E", bg: "#FDF4DC", fgDark: "#F8D471", bgDark: "#F8D47126", fgBold: "#F6C94E", fgBoldDark: "#F8D471" },
	{ id: "green", label: "Green", fg: "#0BB74E", bg: "#D4F0DB", fgDark: "#3CC571", bgDark: "#3CC57126", fgBold: "#0BB74E", fgBoldDark: "#3CC571" },
	{ id: "blue", label: "Blue", fg: "#007AFF", bg: "#D9EBFF", fgDark: "#3395FF", bgDark: "#3395FF26", fgBold: "#007AFF", fgBoldDark: "#3395FF" },
	{ id: "purple", label: "Purple", fg: "#7952F1", bg: "#E7E1FA", fgDark: "#9475F4", bgDark: "#9475F426", fgBold: "#7952F1", fgBoldDark: "#9475F4" },
	{ id: "pink", label: "Pink", fg: "#EC1F66", bg: "#FBD9E4", fgDark: "#F04C85", bgDark: "#F04C8526", fgBold: "#EC1F66", fgBoldDark: "#F04C85" },
	{ id: "red", label: "Red", fg: "#E93245", bg: "#FCDADC", fgDark: "#ED5B6A", bgDark: "#ED5B6A26", fgBold: "#E93245", fgBoldDark: "#ED5B6A" },
];

/** Steph Ango's Flexoki palette (MIT): muted, ink-on-paper colors. Brown is added to match. Backgrounds are a translucent tint of the text color (15%; light-mode yellow 20%). Bold text uses the same color.
 *  Mirrored by the `body.nst-scheme-flexoki` block in styles.css — keep the two in sync. */
export const FLEXOKI_COLORS: ColorDef[] = [
	{ id: "gray", label: "Gray", fg: "#6F6E69", bg: "#6F6E6926", fgDark: "#878580", bgDark: "#87858026", fgBold: "#6F6E69", fgBoldDark: "#878580" },
	{ id: "brown", label: "Brown", fg: "#8B6A4F", bg: "#8B6A4F26", fgDark: "#A88B6E", bgDark: "#A88B6E26", fgBold: "#8B6A4F", fgBoldDark: "#A88B6E" },
	{ id: "orange", label: "Orange", fg: "#BC5215", bg: "#BC521526", fgDark: "#DA702C", bgDark: "#DA702C26", fgBold: "#BC5215", fgBoldDark: "#DA702C" },
	{ id: "yellow", label: "Yellow", fg: "#AD8301", bg: "#AD830133", fgDark: "#D0A215", bgDark: "#D0A21526", fgBold: "#AD8301", fgBoldDark: "#D0A215" },
	{ id: "green", label: "Green", fg: "#66800B", bg: "#66800B26", fgDark: "#879A39", bgDark: "#879A3926", fgBold: "#66800B", fgBoldDark: "#879A39" },
	{ id: "blue", label: "Blue", fg: "#205EA6", bg: "#205EA626", fgDark: "#4385BE", bgDark: "#4385BE26", fgBold: "#205EA6", fgBoldDark: "#4385BE" },
	{ id: "purple", label: "Purple", fg: "#5E409D", bg: "#5E409D26", fgDark: "#8B7EC8", bgDark: "#8B7EC826", fgBold: "#5E409D", fgBoldDark: "#8B7EC8" },
	{ id: "pink", label: "Pink", fg: "#A02F6F", bg: "#A02F6F26", fgDark: "#CE5D97", bgDark: "#CE5D9726", fgBold: "#A02F6F", fgBoldDark: "#CE5D97" },
	{ id: "red", label: "Red", fg: "#AF3029", bg: "#AF302926", fgDark: "#D14D41", bgDark: "#D14D4126", fgBold: "#AF3029", fgBoldDark: "#D14D41" },
];

/** Catppuccin's Latte (light) and Mocha (dark) palettes (MIT): soft pastels. Brown uses Rosewater/Flamingo. Backgrounds are a translucent tint of the text color (15%; light-mode yellow 20%). Bold text uses the same color.
 *  Mirrored by the `body.nst-scheme-catppuccin` block in styles.css — keep the two in sync. */
export const CATPPUCCIN_COLORS: ColorDef[] = [
	{ id: "gray", label: "Gray", fg: "#7C7F93", bg: "#7C7F9326", fgDark: "#9399B2", bgDark: "#9399B226", fgBold: "#7C7F93", fgBoldDark: "#9399B2" },
	{ id: "brown", label: "Brown", fg: "#DC8A78", bg: "#DC8A7826", fgDark: "#F2CDCD", bgDark: "#F2CDCD26", fgBold: "#DC8A78", fgBoldDark: "#F2CDCD" },
	{ id: "orange", label: "Orange", fg: "#FE640B", bg: "#FE640B26", fgDark: "#FAB387", bgDark: "#FAB38726", fgBold: "#FE640B", fgBoldDark: "#FAB387" },
	{ id: "yellow", label: "Yellow", fg: "#DF8E1D", bg: "#DF8E1D33", fgDark: "#F9E2AF", bgDark: "#F9E2AF26", fgBold: "#DF8E1D", fgBoldDark: "#F9E2AF" },
	{ id: "green", label: "Green", fg: "#40A02B", bg: "#40A02B26", fgDark: "#A6E3A1", bgDark: "#A6E3A126", fgBold: "#40A02B", fgBoldDark: "#A6E3A1" },
	{ id: "blue", label: "Blue", fg: "#1E66F5", bg: "#1E66F526", fgDark: "#89B4FA", bgDark: "#89B4FA26", fgBold: "#1E66F5", fgBoldDark: "#89B4FA" },
	{ id: "purple", label: "Purple", fg: "#8839EF", bg: "#8839EF26", fgDark: "#CBA6F7", bgDark: "#CBA6F726", fgBold: "#8839EF", fgBoldDark: "#CBA6F7" },
	{ id: "pink", label: "Pink", fg: "#EA76CB", bg: "#EA76CB26", fgDark: "#F5C2E7", bgDark: "#F5C2E726", fgBold: "#EA76CB", fgBoldDark: "#F5C2E7" },
	{ id: "red", label: "Red", fg: "#D20F39", bg: "#D20F3926", fgDark: "#F38BA8", bgDark: "#F38BA826", fgBold: "#D20F39", fgBoldDark: "#F38BA8" },
];

/** Highlighter-pen colors: bright, opaque backgrounds with darker text in light mode, deep backgrounds with bright text in dark mode. Bold text uses the same color.
 *  Mirrored by the `body.nst-scheme-highlighter` block in styles.css — keep the two in sync. */
export const HIGHLIGHTER_COLORS: ColorDef[] = [
	{ id: "gray", label: "Gray", fg: "#5F6368", bg: "#E3E3E3", fgDark: "#BDBDBD", bgDark: "#4A4A4A", fgBold: "#5F6368", fgBoldDark: "#BDBDBD" },
	{ id: "brown", label: "Brown", fg: "#795548", bg: "#E9D6BE", fgDark: "#D7B899", bgDark: "#5A4636", fgBold: "#795548", fgBoldDark: "#D7B899" },
	{ id: "orange", label: "Orange", fg: "#C25E00", bg: "#FFD59E", fgDark: "#FFB36B", bgDark: "#6B4214", fgBold: "#C25E00", fgBoldDark: "#FFB36B" },
	{ id: "yellow", label: "Yellow", fg: "#8D7300", bg: "#FFF59D", fgDark: "#FFF176", bgDark: "#5E5413", fgBold: "#8D7300", fgBoldDark: "#FFF176" },
	{ id: "green", label: "Green", fg: "#2E7D32", bg: "#C6F6D5", fgDark: "#9CF0B8", bgDark: "#1F5A36", fgBold: "#2E7D32", fgBoldDark: "#9CF0B8" },
	{ id: "blue", label: "Blue", fg: "#0D63B5", bg: "#B3E5FC", fgDark: "#8FD3FF", bgDark: "#1C4E6E", fgBold: "#0D63B5", fgBoldDark: "#8FD3FF" },
	{ id: "purple", label: "Purple", fg: "#7B1FA2", bg: "#E6C3F0", fgDark: "#DDA8F0", bgDark: "#4E2A60", fgBold: "#7B1FA2", fgBoldDark: "#DDA8F0" },
	{ id: "pink", label: "Pink", fg: "#C2185B", bg: "#FFC1DA", fgDark: "#FF9EC4", bgDark: "#6A2645", fgBold: "#C2185B", fgBoldDark: "#FF9EC4" },
	{ id: "red", label: "Red", fg: "#C62828", bg: "#FFC4C0", fgDark: "#FF9E97", bgDark: "#6B2A27", fgBold: "#C62828", fgBoldDark: "#FF9E97" },
];

export type ColorScheme = "notion" | "apple" | "flexoki" | "catppuccin" | "highlighter";

export const COLOR_SCHEMES: { id: ColorScheme; label: string; colors: ColorDef[] }[] = [
	{ id: "notion", label: "Notion", colors: NOTION_COLORS },
	{ id: "apple", label: "Apple", colors: APPLE_COLORS },
	{ id: "flexoki", label: "Flexoki", colors: FLEXOKI_COLORS },
	{ id: "catppuccin", label: "Catppuccin", colors: CATPPUCCIN_COLORS },
	{ id: "highlighter", label: "Highlighter", colors: HIGHLIGHTER_COLORS },
];

/** The colors of a scheme (Notion if the id is unknown, e.g. from a newer version). */
export function colorsFor(scheme: ColorScheme): ColorDef[] {
	return (COLOR_SCHEMES.find((s) => s.id === scheme) ?? COLOR_SCHEMES[0]).colors;
}

/** Applied colors are class names (`nst-fg-red`) whose values come from CSS
 *  variables, so a scheme is just a `nst-scheme-<id>` class on <body> that
 *  swaps those values — switching recolors every note without touching it.
 *  Notion is the stylesheet's default and needs no class. */
export function applyColorScheme(scheme: ColorScheme): void {
	for (const s of COLOR_SCHEMES) document.body.toggleClass(`nst-scheme-${s.id}`, s.id === scheme && s.id !== "notion");
}

export type ColorKind = "text" | "background";

export interface RecentColor {
	kind: ColorKind;
	id: string; // color id, or "default"
}

export function findColor(id: string): ColorDef | undefined {
	return NOTION_COLORS.find((c) => c.id === id);
}

/** Obsidian stamps the current theme as a class on <body>. */
export function isDarkTheme(): boolean {
	return document.body.classList.contains("theme-dark");
}

/** Picks whichever of a light/dark pair of overrides applies to the current theme. */
export function activeMap(light: Record<string, string>, dark: Record<string, string>): Record<string, string> {
	return isDarkTheme() ? dark : light;
}

/** The highlight generated for a customized text color: a translucent tint of
 *  it, the way the Apple scheme's backgrounds work — 15% alpha, or 20% for
 *  yellow in light mode, which washes out on white at 15%. */
export function derivedHighlight(textColor: string, id: string, dark: boolean): string {
	const alpha = !dark && id === "yellow" ? "33" : "26";
	return textColor.slice(0, 7) + alpha;
}

function hexToHsl(hex: string): [number, number, number] {
	const n = parseInt(hex.slice(1, 7), 16);
	const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
	const max = Math.max(r, g, b), min = Math.min(r, g, b);
	const l = (max + min) / 2;
	if (max === min) return [0, 0, l];
	const d = max - min;
	const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
	const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
	return [h / 6, s, l];
}

function hslToHex(h: number, s: number, l: number): string {
	const f = (n: number) => {
		const k = (n + h * 12) % 12;
		const c = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
		return Math.round(c * 255).toString(16).padStart(2, "0");
	};
	return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

/** Turns a highlight color customized in an older version (when highlights
 *  were edited directly) into a text color: its hue and saturation, at the
 *  lightness of the scheme's default text color — so a pale or very dark
 *  highlight still becomes readable text, and the highlight generated from it
 *  (derivedHighlight) keeps the color the user picked. */
export function textColorFromHighlight(highlight: string, defaultText: string): string {
	const [h, s] = hexToHsl(highlight);
	const [, , l] = hexToHsl(defaultText);
	return hslToHex(h, s, l);
}

export interface ColorOverrides {
	textColorsLight: Record<string, string>;
	textColorsDark: Record<string, string>;
}

/**
 * Applied text/highlight colors are written as named classes (`nst-fg-<id>` /
 * `nst-hl-<id>`), not baked-in hex — the actual color comes from `--nst-fg-*` /
 * `--nst-hl-*` CSS custom properties. styles.css defines their defaults for
 * both themes and schemes; this only sets *inline* overrides on <body> for
 * colors the user has customized, clearing them otherwise so the CSS default
 * takes back over. That's what makes already-applied colors update live when
 * the theme changes or a custom color is edited, instead of freezing at
 * apply-time.
 *
 * A customized text color sets the text and bold color and generates its
 * matching highlight (derivedHighlight).
 */
export function refreshColorOverrides(overrides: ColorOverrides): void {
	const dark = isDarkTheme();
	const text = activeMap(overrides.textColorsLight, overrides.textColorsDark);
	for (const def of NOTION_COLORS) {
		const fg = text[def.id];
		const hl = fg ? derivedHighlight(fg, def.id, dark) : undefined;
		// An empty value removes the inline override so the CSS default applies.
		document.body.setCssProps({
			[`--nst-fg-${def.id}`]: fg ?? "",
			[`--nst-fg-${def.id}-bold`]: fg ?? "",
			[`--nst-hl-${def.id}`]: hl ?? "",
		});
	}
}
