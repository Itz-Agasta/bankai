import {
  Component,
  Fragment,
  Suspense,
  createElement,
  lazy,
  memo,
  type CSSProperties,
  type ComponentType,
  type ReactNode,
} from "react";
import siteDataJson from "./generated/home.json";
import type { FramerNode, SiteData, TextStyle } from "./types";
import { applyAttributeOverrides, textOverrides } from "./bankai-content";
import { customBankaiNode } from "./BankaiComponents";
import { GlassBadge } from "./GlassBadge";
import { cn } from "@/lib/utils";

const siteData = siteDataJson as unknown as SiteData;
const moduleLoaders = import.meta.glob<{ default: ComponentType<Record<string, unknown>> }>([
  "./generated/framer-modules/*.js",
  "!./generated/framer-modules/MmsZeieUX.js",
]);
const lazyComponents = new Map<string, ComponentType<Record<string, unknown>>>();

class ModuleBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function getLazyComponent(id: string) {
  const loadModule = moduleLoaders[`./generated/framer-modules/${id}.js`];
  if (!loadModule) return null;
  if (!lazyComponents.has(id)) {
    lazyComponents.set(id, lazy(loadModule));
  }
  return lazyComponents.get(id) || null;
}

function color(value?: string) {
  if (!value) return undefined;
  return siteData.colors[value] || value;
}

function cssSize(value?: string) {
  if (!value) return undefined;
  if (value === "1fr") return undefined;
  return value;
}

function weightFromFont(font?: string) {
  if (!font) return undefined;
  if (/semi.?bold/i.test(font)) return 600;
  if (/medium/i.test(font)) return 500;
  if (/bold/i.test(font)) return 700;
  return 400;
}

function textStyle(style?: TextStyle): CSSProperties {
  if (!style) return {};
  return {
    color: color((style as TextStyle & { color?: string }).color),
    fontSize: style.fontSize,
    fontWeight: weightFromFont(style.font),
    lineHeight: style.lineHeight,
    letterSpacing: style.letterSpacing,
    textTransform: style.transform as CSSProperties["textTransform"],
    textAlign: style.alignment as CSSProperties["textAlign"],
    textDecoration: style.decoration,
    textWrap: style.balance === "true" ? "balance" : undefined,
  };
}

function frameStyle(attrs: Record<string, string>, isRoot: boolean): CSSProperties {
  const isStack = attrs.layout === "stack";
  const isGrid = attrs.layout === "grid";
  const widthIsFr = attrs.width === "1fr";
  const heightIsFr = attrs.height === "1fr";
  const gridColumns = Number(attrs.gridColumns);
  const gridMin = attrs.gridColumnMinWidth || attrs.gridColumnWidth || "200";
  const style: CSSProperties = {
    boxSizing: "border-box",
    position: isRoot ? "relative" : (attrs.position as CSSProperties["position"]) || "relative",
    width: isRoot ? "100%" : cssSize(attrs.width),
    height: isRoot && attrs.height === "1000px" ? "auto" : cssSize(attrs.height),
    minWidth: cssSize(attrs.minWidth),
    maxWidth: cssSize(attrs.maxWidth),
    minHeight: cssSize(attrs.minHeight),
    maxHeight: cssSize(attrs.maxHeight),
    aspectRatio: attrs.aspectRatio,
    flex: widthIsFr || heightIsFr ? "1 1 0" : undefined,
    top: isRoot ? undefined : cssSize(attrs.top),
    right: isRoot ? undefined : cssSize(attrs.right),
    bottom: isRoot ? undefined : cssSize(attrs.bottom),
    left: isRoot ? undefined : cssSize(attrs.left),
    zIndex: attrs.zIndex ? Number(attrs.zIndex) : undefined,
    opacity: attrs.opacity ? Number(attrs.opacity) : undefined,
    display: attrs.visible === "false" ? "none" : isStack ? "flex" : isGrid ? "grid" : undefined,
    flexDirection: attrs.stackDirection === "horizontal" ? "row" : isStack ? "column" : undefined,
    flexWrap: attrs.stackWrap === "true" ? "wrap" : undefined,
    justifyContent: attrs.stackDistribution
      ?.replace("start", "flex-start")
      .replace("end", "flex-end") as CSSProperties["justifyContent"],
    alignItems: attrs.stackAlignment
      ?.replace("start", "flex-start")
      .replace("end", "flex-end") as CSSProperties["alignItems"],
    gap: attrs.gap,
    padding: attrs.padding,
    gridTemplateColumns: isGrid
      ? attrs.gridColumns === "auto-fill"
        ? `repeat(auto-fill, minmax(${gridMin}px, 1fr))`
        : `repeat(${Number.isFinite(gridColumns) && gridColumns > 0 ? gridColumns : 1}, minmax(0, 1fr))`
      : undefined,
    gridTemplateRows:
      isGrid && attrs.gridRows ? `repeat(${attrs.gridRows}, minmax(0, auto))` : undefined,
    gridColumn: attrs.gridColumnSpan
      ? `span ${attrs.gridColumnSpan === "all" ? 99 : attrs.gridColumnSpan}`
      : undefined,
    gridRow: attrs.gridRowSpan ? `span ${attrs.gridRowSpan}` : undefined,
    justifySelf: attrs.gridAlignX as CSSProperties["justifySelf"],
    alignSelf: (attrs.gridAlignY || attrs.stackAlignment) as CSSProperties["alignSelf"],
    backgroundColor: color(attrs.backgroundColor),
    backgroundImage: attrs.backgroundImage ? `url(${attrs.backgroundImage})` : undefined,
    backgroundPosition: attrs.backgroundImage ? "center" : undefined,
    backgroundRepeat: attrs.backgroundImage ? "no-repeat" : undefined,
    backgroundSize: attrs.backgroundImage ? "cover" : undefined,
    borderRadius: attrs.borderRadius,
    borderWidth: attrs.borderWidth,
    borderStyle: attrs.borderStyle as CSSProperties["borderStyle"],
    borderColor: color(attrs.borderColor),
    overflow: attrs.overflow as CSSProperties["overflow"],
    overflowX: attrs.overflowX as CSSProperties["overflowX"],
    overflowY: attrs.overflowY as CSSProperties["overflowY"],
    transform: attrs.rotation ? `rotate(${attrs.rotation}deg)` : undefined,
  };
  if (attrs.position === "absolute" && attrs.centerX) {
    style.left = attrs.centerX;
    style.transform = `${style.transform || ""} translateX(-50%)`.trim();
  }
  if (attrs.position === "absolute" && attrs.centerY) {
    style.top = attrs.centerY;
    style.transform = `${style.transform || ""} translateY(-50%)`.trim();
  }
  return style;
}

const layoutKeys = new Set([
  "nodeId",
  "componentId",
  "position",
  "width",
  "height",
  "minWidth",
  "maxWidth",
  "minHeight",
  "maxHeight",
  "top",
  "right",
  "bottom",
  "left",
  "centerX",
  "centerY",
  "layout",
  "gap",
  "padding",
  "stackDirection",
  "stackDistribution",
  "stackAlignment",
  "stackWrap",
  "gridColumns",
  "gridRows",
  "gridAlignment",
  "gridColumnWidthType",
  "gridColumnWidth",
  "gridColumnMinWidth",
  "gridRowHeightType",
  "gridRowHeight",
  "gridFillWidth",
  "gridFillHeight",
  "gridAlignX",
  "gridAlignY",
  "gridColumnSpan",
  "gridRowSpan",
  "backgroundColor",
  "backgroundImage",
  "imageRendering",
  "borderRadius",
  "borderWidth",
  "borderStyle",
  "borderColor",
  "zIndex",
  "overflow",
  "overflowX",
  "overflowY",
  "inlineTextStyle",
  "visible",
  "locked",
  "opacity",
  "rotation",
  "aspectRatio",
]);

function componentProps(attrs: Record<string, string>) {
  const props: Record<string, unknown> = {};
  for (const [key, raw] of Object.entries(attrs)) {
    if (layoutKeys.has(key)) continue;
    if (raw === "true") props[key] = true;
    else if (raw === "false") props[key] = false;
    else if (/^-?\d+(?:\.\d+)?$/.test(raw)) props[key] = Number(raw);
    else if (raw.startsWith("[") || raw.startsWith("{")) {
      try {
        props[key] = JSON.parse(raw);
      } catch {
        // Framer's XML tool occasionally emits JSON array props with
        // unescaped inner quotes. Omitting the malformed value lets the
        // original code component use its own exported default.
        continue;
      }
    } else props[key] = raw;
  }
  return props;
}

const bankaiNodeClasses: Record<string, string> = {
  SoyYuDr91:
    "min-h-[940px]! bg-forest! bg-[radial-gradient(circle_at_50%_86%,#8fd3ae24,transparent_36%)]! text-white max-[900px]:min-h-[820px]!",
  a3Sn4QmlF: "bg-transparent!",
  Xslk7qbI8: "scroll-mt-24",
  BxFGmaapt: "scroll-mt-24",
  oGzd_b8CX: "text-white!",
  WqaNK_EFE: "text-white/72!",
  zZ6EPo5iK: "text-white/72!",
  WdmgTMFJt: "text-white/72!",
  xFzWpWOkV: "text-white! [&_*]:text-white!",
  gMHJ4No8f: "text-white! [&_*]:text-white!",
  zbu4ZWIeg: "hidden!",
  j607eEmiX: "[&_img]:grayscale [&_img]:sepia-25 [&_img]:hue-rotate-[92deg] [&_img]:saturate-70",
};

const mobileTextSizes: Record<string, string> = {
  "80px": "max-[620px]:text-[clamp(44px,14vw,64px)]!",
  "60px": "max-[620px]:text-[clamp(38px,11vw,52px)]!",
  "44px": "max-[620px]:text-[clamp(30px,8vw,40px)]!",
};

function nodeElement(node: FramerNode, key: string, isRoot = false): ReactNode {
  const attrs = applyAttributeOverrides(node.attrs || {});
  const style = frameStyle(attrs, isRoot);
  const nodeClasses = cn(
    "min-w-0",
    attrs.nodeId && bankaiNodeClasses[attrs.nodeId],
    node.tag === "Content" &&
      "max-[900px]:max-w-[calc(100vw-40px)]! max-[620px]:max-w-[calc(100vw-28px)]!",
    (node.tag.endsWith("Actions") || node.tag === "SectionHeader") &&
      "max-[620px]:flex-col! max-[620px]:items-stretch!",
    node.tag === "DashboardStage" && "origin-top will-change-transform",
    attrs.gridColumns && "max-[620px]:grid-cols-1!",
    (attrs.gridColumns === "3" || attrs.gridColumns === "4") &&
      "min-[621px]:max-[900px]:grid-cols-2!",
  );
  const dataProps = {
    "data-framer-node": node.tag,
    "data-node-id": attrs.nodeId,
    "data-grid-columns": attrs.gridColumns,
    id: attrs.nodeId === "Xslk7qbI8" ? "proof" : attrs.nodeId === "BxFGmaapt" ? "faq" : undefined,
  };

  if (attrs.componentId === "MmsZeieUX") {
    return (
      <div key={key} {...dataProps} style={style} className={nodeClasses}>
        <GlassBadge
          text={attrs.hWA428ws5 ?? ""}
          prefix={attrs.vJFVBsCsf}
          href={attrs.kHk4pyxpA}
          tone={node.tag === "Announcement" ? "dark" : "light"}
        />
      </div>
    );
  }

  const moduleComponent = attrs.componentId ? getLazyComponent(attrs.componentId) : null;
  if (moduleComponent) {
    const ModuleComponent = moduleComponent;
    const customNode = customBankaiNode(attrs.nodeId);
    const moduleStyle: CSSProperties = {
      width: attrs.width === "fit-content" ? undefined : "100%",
      height: attrs.height === "fit-content" ? undefined : "100%",
    };
    return (
      <div
        key={key}
        {...dataProps}
        style={style}
        className={cn(
          nodeClasses,
          "[&>*]:max-w-full [&_[data-styles-preset]]:font-landing! [&_button]:font-landing! [&_input]:font-landing! [&_select]:font-landing! [&_textarea]:font-landing!",
          "[&_[data-framer-name=Avatar]:has(img)]:hidden! [&_img[data-framer-name=Avatar]]:hidden!",
          node.tag === "ChannelFlow" && "[&_div]:font-landing! [&_span]:font-landing!",
        )}
      >
        {customNode || (
          <ModuleBoundary>
            <Suspense fallback={<div className="size-full min-h-px" />}>
              <ModuleComponent
                {...componentProps(attrs)}
                variant={attrs.variant}
                style={moduleStyle}
              />
            </Suspense>
          </ModuleBoundary>
        )}
      </div>
    );
  }

  if (attrs.svg) {
    return (
      <span
        key={key}
        {...dataProps}
        className={nodeClasses}
        style={style}
        dangerouslySetInnerHTML={{ __html: attrs.svg }}
      />
    );
  }

  const children: ReactNode[] = node.children.map((child, index) =>
    nodeElement(child, `${key}.${index}`),
  );
  const preset = attrs.inlineTextStyle ? siteData.textStyles[attrs.inlineTextStyle] : undefined;
  const resolvedText = attrs.nodeId ? (textOverrides[attrs.nodeId] ?? node.text) : node.text;
  const hasText = Boolean(resolvedText);
  const semanticTag = hasText
    ? preset?.tag && /^(h1|h2|h3|h4|h5|h6|p)$/.test(preset.tag)
      ? preset.tag
      : "p"
    : attrs.link
      ? "a"
      : "div";
  const combinedStyle = hasText ? { ...style, ...textStyle(preset) } : style;
  const elementProps: Record<string, unknown> = {
    key,
    ...dataProps,
    style: combinedStyle,
    className: cn(
      nodeClasses,
      hasText && "font-landing! whitespace-pre-wrap",
      hasText && preset?.fontSize && mobileTextSizes[preset.fontSize],
    ),
  };
  if (attrs.link) {
    elementProps.href = attrs.link;
    if (attrs.linkOpenInNewTab === "true") elementProps.target = "_blank";
  }

  return createElement(semanticTag, elementProps, resolvedText, children.length ? children : null);
}

export const FramerPage = memo(function FramerPage() {
  const { page } = siteData;
  return <Fragment>{nodeElement(page, page.attrs.nodeId || "page", true)}</Fragment>;
});

export function FramerModule({ id, props = {} }: { id: string; props?: Record<string, unknown> }) {
  const Component = getLazyComponent(id);
  if (!Component) return null;
  return (
    <ModuleBoundary>
      <Suspense fallback={null}>
        <Component {...props} />
      </Suspense>
    </ModuleBoundary>
  );
}
