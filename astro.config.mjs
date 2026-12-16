// @ts-check
import {defineConfig, fontProviders} from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'IBM Plex Sans',
            cssVariable: '--font-plex',
            weights: [400, 500, 600],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['sans-serif'],
        },
    ],
    vite: {
        plugins: [tailwindcss()],
    },
});
