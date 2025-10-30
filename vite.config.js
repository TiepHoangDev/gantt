import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    root: '.',
    build: {
        lib: {
            entry: resolve(__dirname, 'src/index.js'),
            name: 'Gantt',
            fileName: 'frappe-gantt',
        },
        rollupOptions: {
            output: {
                format: 'cjs',
                assetFileNames: 'frappe-gantt[extname]',
                entryFileNames: 'frappe-gantt.[format].js'
            },
        },
    },
    output: { interop: 'auto' },
    server: { 
        open: '/test_src.html',
        watch: { 
            include: ['src/**/*', 'test_src.html']
        }
    }
});