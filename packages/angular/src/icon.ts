import { Directive, ElementRef, Renderer2, computed, effect, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { iconBody, iconClass, logoMarkup, illiconMarkup, illustrationMarkup, sparkMarkup, type IconSize } from '@nirmal/design-system-core';

/**
 * A line icon on a native svg: <svg ndsIcon="anchor"></svg>.
 * Hidden from assistive technology unless it has a label.
 */
@Directive({
  selector: 'svg[ndsIcon]',
  host: {
    '[attr.class]': 'cls()', 'viewBox': '0 0 24 24', '[attr.data-nds-i]': 'ndsIcon()',
    '[attr.aria-hidden]': 'label() ? null : "true"', '[attr.focusable]': 'label() ? null : "false"',
    '[attr.role]': 'label() ? "img" : null', '[attr.aria-label]': 'label() || null',
  },
})
export class NdsIcon {
  private r = inject(Renderer2);
  private host = inject<ElementRef<SVGSVGElement>>(ElementRef);
  /** Icon name from the Nirmal set. */
  readonly ndsIcon = input.required<string>();
  readonly size = input<IconSize>();
  /** Give a label only when the icon carries meaning on its own. */
  readonly label = input<string>();
  /** Extra classes (the svg's own class attribute is replaced). */
  readonly extraClass = input<string>();
  protected cls = computed(() => iconClass(this.size(), this.extraClass()));
  constructor() {
    // Drawn with the renderer, not innerHTML, so it also renders on the server.
    effect(() => drawSvg(this.r, this.host.nativeElement, iconBody(this.ndsIcon())));
  }
}

interface SvgNode { tag: string; attrs: Array<[string, string]>; children: SvgNode[] }
/** Parses the design system's own icon markup: elements and attributes only, no text. */
export function parseSvg(markup: string): SvgNode[] {
  const root: SvgNode = { tag: '', attrs: [], children: [] };
  const stack = [root];
  const re = /<(\/?)([a-zA-Z][\w:-]*)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g;
  for (const m of markup.matchAll(re)) {
    if (m[1]) { if (stack.length > 1) stack.pop(); continue; }
    const node: SvgNode = { tag: m[2], attrs: Array.from(m[3].matchAll(/([\w:-]+)="([^"]*)"/g), (a) => [a[1], a[2]] as [string, string]), children: [] };
    stack[stack.length - 1].children.push(node);
    if (!m[4]) stack.push(node);
  }
  return root.children;
}
function drawSvg(r: Renderer2, el: Element, markup: string) {
  while (el.firstChild) r.removeChild(el, el.firstChild);
  const add = (parent: Element, nodes: SvgNode[]) => {
    for (const n of nodes) {
      const child = r.createElement(n.tag, 'svg') as Element;
      for (const [k, v] of n.attrs) r.setAttribute(child, k, v);
      r.appendChild(parent, child);
      add(child, n.children);
    }
  };
  add(el, parseSvg(markup));
}

/** Trusted drawing helpers for the design system's own markup. */
export function useTrusted() {
  const san = inject(DomSanitizer);
  return {
    logo: (size: number, lockup?: boolean) => san.bypassSecurityTrustHtml(logoMarkup(size, lockup)),
    illicon: (name: string) => san.bypassSecurityTrustHtml(illiconMarkup(name)),
    illustration: (name: string) => san.bypassSecurityTrustHtml(illustrationMarkup(name)),
    spark: (values: number[]) => san.bypassSecurityTrustHtml(sparkMarkup(values)),
  };
}
