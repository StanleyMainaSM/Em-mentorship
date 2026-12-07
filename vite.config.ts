import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { defineConfig } from 'vite';

const imageExtensions = /\.(avif|gif|jpe?g|png|tiff?)$/i;

export default defineConfig(() => ({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'publish-all-organization-images-as-webp',
      apply: 'build',
      async closeBundle(error?: Error): Promise<void> {
        if (error) return;
        const distImages = path.resolve(__dirname, 'dist/images');
        const sourceImages = path.resolve(__dirname, 'src/assets/images');
        fs.mkdirSync(distImages, { recursive: true });

        // Publish every source photograph as a directly addressable WebP file.
        if (fs.existsSync(sourceImages)) {
          const files = fs.readdirSync(sourceImages).filter((file) => imageExtensions.test(file));
          for (const file of files) {
            const source = path.join(sourceImages, file);
            const output = path.join(distImages, file.replace(imageExtensions, '.webp'));
            await sharp(source)
              .rotate()
              .resize({ width: 1920, withoutEnlargement: true })
              .webp({ quality: 78, effort: 4 })
              .toFile(output);
          }
        }

        // Keep the homepage hero on the same direct-public-WebP delivery path.
        const publicHero = path.resolve(__dirname, 'public/images/hero-nairobi-mentorship.jpg');
        const optimizedHero = path.join(distImages, 'hero-nairobi-mentorship.webp');
        if (fs.existsSync(publicHero)) {
          await sharp(publicHero)
            .rotate()
            .resize({ width: 1920, withoutEnlargement: true })
            .webp({ quality: 78, effort: 4 })
            .toFile(optimizedHero);
        }
      },
    },
  ],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  server: {
    hmr: process.env.DISABLE_HMR !== 'true',
    watch: process.env.DISABLE_HMR === 'true' ? null : {},
  },
}));
