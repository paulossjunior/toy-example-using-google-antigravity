import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
    viteConfig,
    defineConfig({
        test: {
            environment: 'jsdom',
            exclude: [...configDefaults.exclude, 'e2e/*'],
            root: fileURLToPath(new URL('./', import.meta.url)),
            globals: true,
            setupFiles: ['./tests/setup.ts'],
            coverage: {
                provider: 'v8',
                reporter: ['text', 'json', 'html', 'lcov'],
                exclude: [
                    'node_modules/',
                    'tests/',
                    '**/*.test.ts',
                    '**/*.spec.ts',
                    '**/types/',
                    '**/*.d.ts',
                    'dist/',
                    '.nuxt/',
                    'coverage/',
                ],
                all: true,
                lines: 80,
                functions: 80,
                branches: 80,
                statements: 80,
            },
        },
    })
)
