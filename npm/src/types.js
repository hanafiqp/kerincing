// Types for the copied files. TypeScript finds bell.d.ts next to bell.js by itself, so the imports stay the same.
import { STYLES } from "./catalog.js";

export const TONES = ["crisp", "soft", "muted", "bright", "felt", "glass", "arcade"];
const union = (names) => names.map((n) => `"${n}"`).join(" | ");

const MOUNT = `export type Style = ${union(STYLES)};

/** What an icon file exports. */
export interface Icon {
  readonly name: string;
  readonly label: string;
  readonly group: string;
  readonly story: string;
  readonly color: string;
  readonly svg: string;
  readonly simple?: boolean;
  readonly [more: string]: unknown;
}

export interface MountOptions {
  /** Default: "fun". For the interface of an app, "line" or "solid". */
  style?: Style;
  /** Width and height in pixels. Default: 48. */
  size?: number;
  /** A CSS color, instead of the icon's own. */
  color?: string;
  /** For an icon without a -simple version: the line and the color of the simple icons. */
  bold?: boolean;
  /** false: it stays quiet. A function is asked on every play, for a mute button. Default: true. */
  sound?: boolean | (() => boolean);
  /** false: it stays still. Default: true. */
  motion?: boolean | (() => boolean);
}

export interface Mounted {
  svg: SVGSVGElement;
  play(): void;
  /** Empties the element and stops listening to it. */
  destroy(): void;
}

export function mount(el: HTMLElement, icon: Icon, options?: MountOptions): Mounted;
export function nameOf(icon: Icon): string;
`;

const AUDIO = `export type Tone = ${union(TONES)};

/** One tone for the whole page. Default: "crisp". */
export function setPack(name: Tone): void;
`;

const PLAYER = `/** Fades out every sound now, for a mute button. */
export function stopAllSounds(): void;
`;

const ICON = `import type { Icon } from "../mount.js";
declare const icon: Icon;
export default icon;
`;

const REACT = `import type { ButtonHTMLAttributes, ReactElement } from "react";
import type { Icon, MountOptions, Style } from "./mount.js";

export interface KerincingProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "children">, Omit<MountOptions, "style"> {
  icon: Icon;
  /** The style of the icon. Default: "fun". */
  look?: Style;
}

export function Kerincing(props: KerincingProps): ReactElement;
`;

// The [file, source] pairs of types for these icon files and, if asked, the React component.
// Vue and Svelte need none: their components are written in TypeScript (see wrappers.js).
export const typesFor = (iconFiles, framework) => [
  ["mount.d.ts", MOUNT],
  ["audio.d.ts", AUDIO],
  ["player.d.ts", PLAYER],
  ...iconFiles.map((f) => [f.replace(/\.js$/, ".d.ts"), ICON]),
  ...(framework === "react" ? [["Kerincing.d.ts", REACT]] : []),
];
