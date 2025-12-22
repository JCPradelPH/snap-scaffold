const config = {
  stories: ["../src/presentation/components/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],
  framework: {
    name: "@storybook/react-webpack5",
    options: {},
  },
  staticDirs: ["../public"],
  typescript: {
    check: false,
    reactDocgen: false,
  },
  webpackFinal: async (config: any) => {
    const webpack = require("webpack");
    const path = require("path");
    const fs = require("fs");

    // Mock next/navigation for Storybook (components use useRouter hook)
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "next/navigation": path.resolve(__dirname, "./next-navigation-mock.js"),
      "@": path.resolve(__dirname, "../src"),
    };

    // Ensure TypeScript/TSX files are processed with babel-loader
    const rules = config.module?.rules || [];

    // Find and update all rules that handle TypeScript files
    rules.forEach((rule: any) => {
      if (
        rule &&
        rule.test &&
        (typeof rule.test === "string"
          ? rule.test.includes("tsx?") || rule.test.includes("ts")
          : rule.test.toString().includes("tsx?") ||
            rule.test.toString().includes("ts"))
      ) {
        // Find babel-loader in the rule
        if (rule.use && Array.isArray(rule.use)) {
          const babelLoader = rule.use.find(
            (loader: any) =>
              loader &&
              (typeof loader === "string"
                ? loader.includes("babel")
                : loader.loader?.includes("babel") ||
                  loader === "babel-loader")
          );
          if (babelLoader && typeof babelLoader === "object") {
            babelLoader.options = babelLoader.options || {};
            babelLoader.options.presets = [
              ...(babelLoader.options.presets || []),
              ["@babel/preset-typescript", { allowNamespaces: true }],
              ["@babel/preset-react", { runtime: "automatic" }],
            ];
          }
        } else if (rule.loader && rule.loader.includes("babel")) {
          // Handle single loader case
          rule.options = rule.options || {};
          rule.options.presets = [
            ...(rule.options.presets || []),
            ["@babel/preset-typescript", { allowNamespaces: true }],
            ["@babel/preset-react", { runtime: "automatic" }],
          ];
        }
      }
    });

    // Also ensure babel-loader processes .ts and .tsx files
    // Add a rule if TypeScript files aren't being handled
    const hasTsRule = rules.some(
      (rule: any) =>
        rule &&
        rule.test &&
        (typeof rule.test === "string"
          ? rule.test.includes("tsx?")
          : rule.test.toString().includes("tsx?"))
    );

    if (!hasTsRule) {
      rules.push({
        test: /\.(ts|tsx)$/,
        use: [
          {
            loader: require.resolve("babel-loader"),
            options: {
              presets: [
                ["@babel/preset-typescript", { allowNamespaces: true }],
                ["@babel/preset-react", { runtime: "automatic" }],
              ],
            },
          },
        ],
        exclude: /node_modules/,
      });
    }

    // Configure resolve to handle .js imports resolving to .ts/.tsx files
    // This is needed because Next.js uses .js extensions in imports for ESM compatibility
    config.resolve = config.resolve || {};
    config.resolve.extensions = [
      ".ts",
      ".tsx",
      ".js",
      ".jsx",
      ".json",
      ...(config.resolve.extensions || []),
    ];

    // Add plugin to resolve .js imports to .ts/.tsx files
    config.plugins = config.plugins || [];
    
    // Use NormalModuleReplacementPlugin to handle .js -> .ts/.tsx resolution
    // This allows imports like './Component.js' to resolve to './Component.tsx'
    config.plugins.push(
      new webpack.NormalModuleReplacementPlugin(/\.js$/, (resource: any) => {
        // Only process files in src directory
        if (!resource.context.includes("src")) {
          return;
        }

        // Try to resolve .tsx first, then .ts
        const tsxPath = resource.request.replace(/\.js$/, ".tsx");
        const tsPath = resource.request.replace(/\.tsx$/, ".ts").replace(/\.js$/, ".ts");
        
        // Get the full path
        const context = resource.context;
        const tsxFullPath = path.resolve(context, tsxPath);
        const tsFullPath = path.resolve(context, tsPath);

        // Check if .tsx file exists
        if (fs.existsSync(tsxFullPath)) {
          resource.request = tsxPath;
          return;
        }

        // Check if .ts file exists
        if (fs.existsSync(tsFullPath)) {
          resource.request = tsPath;
          return;
        }
      })
    );

    return config;
  },
};
export default config;

