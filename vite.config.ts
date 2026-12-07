import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import {defineConfig} from 'vite';

const imageExtensions = /\\.(avif|gif|jpe?g|png|tiff?)$/i;

export default defineConfig(() => ({
  plugins: [
    {
      name: 'optimize-imported-images',
      enforce: 'pre',
      apply: 'build',
      async load(id) {
        const filePath = id.split('?')[0];
        if (!imageExtensions.test(filePath) || !filePath.includes('/src/assets/')) return null;
        const optimized = await sharp(filePath)
          .rotate()
          .resize({width: 1920, withoutEnlargement: true})
          .webp({quality: 78, effort: 4})
          .toBuffer();
        const outputName = path.basename(filePath).replace(imageExtensions, '.webp');
        const referenceId = this.emitFile({
          type: 'asset',
          fileName: 'assets/optimized/' + outputName,
          source: optimized,
        });
        return {
          code: 'export default import.meta.ROLLUP_FILE_URL_' + referenceId + ';',
          map: null,
        };
      },
    },
    react(),
    tailwindcss(),
    {
      name: 'copy-unbundled-src-assets-and-optimize-public-images',
      apply: 'build',
      async closeBundle(error?: Error): Promise<void> {
        if (error) return;
        const distDir = path.resolve(__dirname, 'dist');
        const srcAssets = path.resolve(__dirname, 'src/assets');
        const distAssets = path.resolve(distDir, 'src/assets');
        if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
          fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
        }
        const publicHero = path.resolve(__dirname, 'public/images/hero-nairobi-mentorship.jpg');
        const optimizedHero = path.resolve(distDir, 'images/hero-nairobi-mentorship.webp');
        if (fs.existsSync(publicHero)) {
          fs.mkdirSync(path.dirname(optimizedHero), {recursive: true});
          await sharp(publicHero)
            .rotate()
            .resize({width: 1920, withoutEnlargement: true})
            .webp({quality: 78, effort: 4})
            .toFile(optimizedHero);
        }
      },
    },
  ],
  resolve: {alias: {'@': path.resolve(__dirname, '.')}},
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));