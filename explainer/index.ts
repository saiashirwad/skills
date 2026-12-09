// Zero-Effect end-user DSL for audio-driven DOM explainer videos.

export interface PauseNode {
  readonly _tag: "Pause";
  readonly seconds: number;
}

export type SayItem = string | PauseNode;

/** 1-based line highlight spec: single line (4), inclusive range ([2, 5]), or string ("1-3, 7"). */
export type LineFocus = number | readonly [number, number] | string;

export interface TitleBlock {
  readonly _tag: "Title";
  readonly heading: string;
  readonly sub?: string;
}

export interface TextBlock {
  readonly _tag: "Text";
  readonly content: string;
  readonly muted?: boolean;
  readonly size?: "sm" | "md" | "lg";
}

export interface BulletsBlock {
  readonly _tag: "Bullets";
  readonly title?: string;
  readonly items: readonly string[];
  /** Show items 0..reveal (inclusive). Omit to show all. */
  readonly reveal?: number;
  /** Emphasize a specific item index and dim others. */
  readonly active?: number;
}

export interface CodeBlock {
  readonly _tag: "Code";
  readonly source: string;
  readonly lang: string;
  readonly title?: string;
  readonly focus?: LineFocus;
}

export interface DiagramBlock {
  readonly _tag: "Diagram";
  readonly source: string;
  readonly caption?: string;
  /** Highlight one or more Mermaid node IDs (e.g. "CACHE" or ["A", "B"]). */
  readonly focus?: string | readonly string[];
}

export interface CalloutBlock {
  readonly _tag: "Callout";
  readonly label: string;
  readonly value: string;
  readonly sub?: string;
  readonly tone?: "accent" | "success" | "warning";
}

export interface ImageBlock {
  readonly _tag: "Image";
  readonly src?: string;
  readonly prompt?: string;
  readonly alt?: string;
  readonly caption?: string;
}

export interface SplitBlock {
  readonly _tag: "Split";
  readonly left: Block;
  readonly right: Block;
  readonly ratio?: string;
}

export interface StackBlock {
  readonly _tag: "Stack";
  readonly children: readonly Block[];
  readonly gap?: number;
  readonly align?: "start" | "center" | "stretch";
}

export type Block =
  | TitleBlock
  | TextBlock
  | BulletsBlock
  | CodeBlock
  | DiagramBlock
  | CalloutBlock
  | ImageBlock
  | SplitBlock
  | StackBlock;

export type ShowInput = Block | ((step: number) => Block);

export interface Beat {
  readonly _tag: "Beat";
  readonly say?: string | readonly SayItem[];
  readonly show: ShowInput;
  /** Optional trailing pause in seconds after the beat finishes. */
  readonly pause?: number;
  readonly voice?: string;
  readonly style?: string;
}

export interface VideoOptions {
  readonly title?: string;
  readonly voice?: string;
  readonly style?: string;
  readonly model?: string;
  readonly imageModel?: string;
  readonly concurrency?: number;
}

export interface Video {
  readonly _tag: "Video";
  readonly options: VideoOptions;
  readonly beats: readonly Beat[];
}

export const pause = (seconds: number): PauseNode => ({
  _tag: "Pause",
  seconds,
});

export const title = (heading: string, sub?: string): TitleBlock => ({
  _tag: "Title",
  heading,
  sub,
});

export const text = (
  content: string,
  opts?: { readonly muted?: boolean; readonly size?: "sm" | "md" | "lg" },
): TextBlock => ({
  _tag: "Text",
  content,
  ...opts,
});

export const bullets = (
  items: readonly string[],
  opts?: { readonly title?: string; readonly reveal?: number; readonly active?: number },
): BulletsBlock => ({
  _tag: "Bullets",
  items,
  ...opts,
});

export const code = (
  source: string,
  opts?: {
    readonly lang?: string;
    readonly title?: string;
    readonly focus?: LineFocus;
  },
): CodeBlock => ({
  _tag: "Code",
  source: source.replace(/^\n/, "").replace(/\n\s*$/, ""),
  lang: opts?.lang ?? "ts",
  title: opts?.title,
  focus: opts?.focus,
});

export const diagram = (
  source: string,
  opts?: { readonly caption?: string; readonly focus?: string | readonly string[] },
): DiagramBlock => ({
  _tag: "Diagram",
  source: source.trim(),
  caption: opts?.caption,
  focus: opts?.focus,
});

export const callout = (
  label: string,
  value: string,
  opts?: { readonly sub?: string; readonly tone?: "accent" | "success" | "warning" },
): CalloutBlock => ({
  _tag: "Callout",
  label,
  value,
  ...opts,
});

export const image = (
  srcOrPrompt: string | { readonly prompt: string },
  opts?: { readonly alt?: string; readonly caption?: string },
): ImageBlock =>
  typeof srcOrPrompt === "string"
    ? { _tag: "Image", src: srcOrPrompt, ...opts }
    : { _tag: "Image", prompt: srcOrPrompt.prompt, ...opts };

export const split = (
  left: Block,
  right: Block,
  opts?: { readonly ratio?: string },
): SplitBlock => ({
  _tag: "Split",
  left,
  right,
  ratio: opts?.ratio,
});

export const stack = (
  children: readonly Block[],
  opts?: { readonly gap?: number; readonly align?: "start" | "center" | "stretch" },
): StackBlock => ({
  _tag: "Stack",
  children,
  ...opts,
});

export const beat = (input: {
  readonly say?: string | readonly SayItem[];
  readonly show: ShowInput;
  readonly pause?: number;
  readonly voice?: string;
  readonly style?: string;
}): Beat => ({
  _tag: "Beat",
  ...input,
});

export const video = (options: VideoOptions, beats: readonly Beat[]): Video => ({
  _tag: "Video",
  options,
  beats,
});
