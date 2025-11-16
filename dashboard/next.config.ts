import type { NextConfig } from "next";
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

process.env.NEXT_PRIVATE_LOCAL_WEBPACK = '5';

const nextConfig: NextConfig = {
  webpack(config, options) {
    const { isServer } = options;
    config.plugins.push(
      new NextFederationPlugin({
        name: 'dashboard',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          reports: `reports@http://localhost:3001/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
        },
        shared: {
          react: { singleton: true, eager: true, requiredVersion: false },
          'react-dom': { singleton: true, eager: true, requiredVersion: false },
        },
      })
    );
    return config;
  },
};

export default nextConfig;
