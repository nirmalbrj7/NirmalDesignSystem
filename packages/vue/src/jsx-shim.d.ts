// The Vue JSX types omit `children`, which the automatic runtime passes to h() as the third argument.
export {};
declare module '@vue/runtime-dom' {
  interface ReservedProps { children?: unknown }
}
