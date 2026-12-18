export type ThemeId = "bistro-burgundy" | "forge-ochre" | "aegean-coral" | "racing-claret";
export type Venture = "opening-radar" | "iron-sniper" | "park-slip-maps" | "estate-comp";
export type SwatchRole = "ground" | "accent" | "accent-deep" | "tint" | "muted" | "secondary" | "highlight" | "positive" | "positive-wash" | "cta" | "ink" | "ink-muted" | "hairline" | "contrast-band";
export interface Swatch {
    name: string;
    hex: string;
    role: SwatchRole;
    textOn?: string;
    usage: string;
}
export interface ThemeFonts {
    display: string;
    body: string;
    mono: string;
    displayWeight: number;
    note: string;
}
export interface Theme {
    id: ThemeId;
    name: string;
    venture: Venture;
    product: string;
    summary: string;
    accent: string;
    fonts: ThemeFonts;
    swatches: Swatch[];
    motif: string[];
}
export declare const THEMES: readonly Theme[];
export declare const THEME_IDS: ThemeId[];
export declare const VENTURES: readonly {
    id: Venture;
    name: string;
    theme: ThemeId;
}[];
export declare function themeById(id: string): Theme | undefined;
export declare function relativeLuminance(hex: string): number;
export declare function contrastRatio(a: string, b: string): number;
export declare function toOklch(hex: string): {
    l: number;
    c: number;
    h: number;
};
export declare function formatOklch(hex: string): string;
