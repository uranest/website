export {};

declare global {
  interface Window {
    __uraCm?: Map<string, { dom: Node; destroy: () => void }>;
    __uraDocsToc?: string;
    __uraDocsTocScroll?: () => void;
    __uraFlatBoot?: boolean;
    __uraPipeStep?: number;
    __uraRail?: boolean;
    __uraLibClose?: Record<string, () => void>;
    __uraLibKeys?: boolean;
    __uraFeatPick?: (id: string) => void;
    __uraFeatNow?: () => string;
    __uraFeatKeys?: boolean;
  }

  var __URA_SSR__: boolean | undefined;
}
