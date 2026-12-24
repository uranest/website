export {};

declare global {
  interface Window {
    __uraCm?: Map<string, { dom: Node; destroy: () => void }>;
    __uraFlatBoot?: boolean;
    __uraPipeStep?: number;
    __uraRail?: boolean;
    __uraRailSync?: () => void;
    __uraLibClose?: Record<string, () => void>;
    __uraLibKeys?: boolean;
    __uraLibPipe?: boolean;
    __uraLibPipeStep?: number;
    __uraLibIo_libraries?: IntersectionObserver;
    __uraLibIo_projects?: IntersectionObserver;
    __uraLibSettle_libraries?: number;
    __uraLibSettle_projects?: number;
    __uraLibMapLive?: boolean;
    __uraLibMapHot?: string;
    __uraLibMapIo?: IntersectionObserver;
    __uraFeatPick?: (id: string) => void;
    __uraFeatNow?: () => string;
    __uraFeatKeys?: boolean;
    __uraHomeLeave?: number;
    __uraHomeWalkOff?: (() => void) | null;
    __uraHomeWalkRoot?: Element | null;
    __uraSpaceBg?: boolean;
  }

  var __URA_SSR__: boolean | undefined;
}
