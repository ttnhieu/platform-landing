import type { Preview } from "@storybook/vue3-vite";
import { setup } from "@storybook/vue3";

import PrimeVue from "primevue/config";
import Aura from "@primeuix/themes/aura";
import "primeicons/primeicons.css";

import "../src/assets/styles/main.scss";

setup((app) => {
  app.use(PrimeVue, {
    // unstyled: true,
    // pt: Tailwind,
    theme: {
      preset: Aura,
    },
  });
});

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
};

export default preview;
