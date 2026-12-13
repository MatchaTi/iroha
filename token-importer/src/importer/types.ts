// Shared data model for the token importer.

export interface TokenEntry {
  light: string;
  dark?: string;
}

export interface TypographyConfig {
  sans: string | null;
  serif: string | null;
  mono: string | null;
}

export interface ShadowConfig {
  color?: string;
  opacity?: number;
  x?: number;
  y?: number;
  blur?: number;
  spread?: number;
}

/** Tokens-only payload emitted by the web app. Legacy fields are tolerated. */
export interface TokenBundle {
  format?: string;
  version?: number;
  name?: string;
  description?: string;
  tokens?: Record<string, TokenEntry>;
  typography?: Partial<TypographyConfig>;
  radius?: number | null;
  shadow?: ShadowConfig | null;
  docs?: { pages?: any[] } | null;
}

/**
 * Everything a section builder needs. Builders receive this instead of closing
 * over the body of `importTokens`, so each section can live in its own module.
 */
export interface ImportContext {
  tokens: Record<string, TokenEntry>;
  tokenNames: string[];
  typography: TypographyConfig;
  radiusPx: number;
  shadow: ShadowConfig | null;
  projectName: string;
  projectDescription: string;
  root: FrameNode;
  varMap: Record<string, Variable>;
  collection: VariableCollection;
  lightModeId: string;
  typeStyleMap: Record<string, string>;
  sansFamily: string;
  sansSemiboldFamily: string;
  sansSemiboldStyle: string;
  sansMediumFamily: string;
  sansMediumStyle: string;
  serifFont: FontName | null;
  monoFont: FontName | null;
  uiMediumFamily: string;
  uiMediumStyle: string;
  btnComps: ComponentNode[];
  btnCompMap: Record<string, ComponentNode>;
  accComps: ComponentNode[];
  accCompMap: Record<string, ComponentNode>;
  altComps: ComponentNode[];
  altCompMap: Record<string, ComponentNode>;
  adlgComps: ComponentNode[];
  adlgCompMap: Record<string, ComponentNode>;
  docs: any[];
  /** Radius multiplier derived from the design's base radius. */
  rad: (factor: number) => number;
}
