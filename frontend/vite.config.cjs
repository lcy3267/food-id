const { defineConfig } = require("vite");
const uniModule = require("@dcloudio/vite-plugin-uni");
const uni = (uniModule.default && uniModule.default.default) || uniModule.default || uniModule;

module.exports = defineConfig({
  plugins: [uni()],
  esbuild: false,
  optimizeDeps: {
    noDiscovery: true,
    include: []
  }
});
