declare module 'aos' {
    interface AOSOptions {
      disable?: boolean | 'mobile' | 'phone' | 'tablet';
      startEvent?: string;
      initClassName?: string;
      animatedClassName?: string;
      useClassNames?: boolean;
      disableMutationObserver?: boolean;
      debounceDelay?: number;
      throttleDelay?: number;
      offset?: number;
      delay?: number;
      duration?: number;
      easing?: string;
      once?: boolean;
      mirror?: boolean;
      anchorPlacement?: string;
    }
  
    export default class AOS {
      static init(options?: AOSOptions): void;
      static refresh(): void;
      static refreshHard(): void;
    }
  }
  