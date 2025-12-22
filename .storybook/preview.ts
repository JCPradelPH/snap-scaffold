import { StorybookThemeDecorator } from "../src/presentation/theme/StorybookThemeDecorator";

const preview = {
  parameters: {
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [StorybookThemeDecorator],
};

export default preview;

