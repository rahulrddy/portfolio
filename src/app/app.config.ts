import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Angular compiles the portfolio to semantic static HTML at build time.
// Small native progressive-enhancement islands are initialized by main.ts.
export const appConfig: ApplicationConfig = { providers: [provideBrowserGlobalErrorListeners()] };
