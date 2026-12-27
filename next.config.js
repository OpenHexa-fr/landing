/** @type {import("next").NextConfig} */
const nextConfig = {
  // Image de prod sans node_modules complet, démarrée par `node server.js` (voir Dockerfile).
  output: "standalone",
};

module.exports = nextConfig;
