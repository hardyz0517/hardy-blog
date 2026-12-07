import type { Plugin } from '@docusaurus/types';
import type { Module } from 'webpack';

const mermaidModules = /[\\/]node_modules[\\/](?:mermaid|@mermaid-js)(?:[\\/]|$)/;

export default function mermaidChunksPlugin(): Plugin {
  return {
    name: 'mermaid-chunks',
    configureWebpack(_config, isServer) {
      if (isServer) return;

      return {
        optimization: {
          splitChunks: {
            cacheGroups: {
              mermaid: {
                name: 'mermaid',
                chunks: 'async',
                enforce: true,
                priority: 50,
                reuseExistingChunk: true,
                test: (module: Module) => mermaidModules.test(module.identifier()),
              },
            },
          },
        },
      };
    },
  };
}
