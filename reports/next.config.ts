import type { NextConfig } from "next";
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

process.env.NEXT_PRIVATE_LOCAL_WEBPACK = '5';

const nextConfig: NextConfig = {
  webpack(config, options) {
    const { isServer } = options;
    config.plugins.push(
      new NextFederationPlugin({
        name: 'reports',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './SalesReport': './components/SalesReport.tsx',
          './AnalyticsReport': './components/AnalyticsReport.tsx',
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
