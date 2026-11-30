import { bindings, defineConfig } from "cf/config";
export default defineConfig({worker:{name:"jurimetrics",entrypoint:"./src/worker.js",compatibilityDate:"2026-11-30",env:{ASSETS:bindings.assets()},assets:{runWorkerFirst:["/api/*"]}}});
