// External Globals
declare var React: {
  useState: <T>(initialState: T | (() => T)) => [T, (newState: T | ((prev: T) => T)) => void];
  useEffect: (effect: () => void | (() => void), deps?: any[]) => void;
  useMemo: <T>(factory: () => T, deps: any[] | undefined) => T;
  useCallback: <T extends Function>(callback: T, deps: any[]) => T;
  useRef: <T>(initialValue: T) => { current: T };
};
declare var ReactDOM: {
  createRoot: (container: Element | DocumentFragment) => {
    render: (element: any) => void;
  };
};

// Global Hooks
declare var useState: <T>(initialState: T | (() => T)) => [T, (newState: T | ((prev: T) => T)) => void];
declare var useEffect: (effect: () => void | (() => void), deps?: any[]) => void;

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
  interface IntrinsicAttributes {
    [key: string]: any;
  }
}

// Global Interfaces
interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface IconProps {
  size?: number;
  className?: string;
}

interface AuthUser {
  email: string;
  name: string;
  avatar?: string;
}
