import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  // Настройки для расширения Story Explorer
  core: {
    disableTelemetry: true,
    enableCrashReports: false,
  },
  features: {
    storyStoreV7: true,
  },
  viteFinal: async (config) => {
    // Настройка для работы с Material-UI
    config.define = {
      ...config.define,
      global: 'globalThis',
    };
    return config;
  },
};

export default config;
