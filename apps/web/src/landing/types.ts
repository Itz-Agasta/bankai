export interface FramerNode {
  tag: string;
  attrs: Record<string, string>;
  text?: string;
  children: FramerNode[];
}

export interface TextStyle {
  path: string;
  font?: string;
  fontSize?: string;
  lineHeight?: string;
  letterSpacing?: string;
  paragraphSpacing?: string;
  transform?: string;
  alignment?: string;
  decoration?: string;
  balance?: string;
  tag?: string;
}

export interface SiteData {
  page: FramerNode;
  colors: Record<string, string>;
  textStyles: Record<string, TextStyle>;
}
