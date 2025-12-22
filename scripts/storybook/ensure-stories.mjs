#!/usr/bin/env node

import { basename, dirname, extname, join } from "path";
import { fileURLToPath } from "url";
import { readFile, readdir, stat, writeFile } from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = join(__dirname, "../..");

const COMPONENTS_DIR = join(projectRoot, "src/presentation/components");
const REPORT_FILE = join(projectRoot, "storybook/missing-stories.generated.md");

const IGNORE_PATTERNS = [/\.stories\.tsx?$/, /\.test\.tsx?$/, /\.styles\.ts$/, /index\.ts$/];

function shouldIgnoreFile(filename) {
  return IGNORE_PATTERNS.some((pattern) => pattern.test(filename));
}

function getExpectedStoryPath(componentPath) {
  const dir = dirname(componentPath);
  const name = basename(componentPath, extname(componentPath));
  return join(dir, `${name}.stories.tsx`);
}

function generateStoryStub(componentPath, componentName) {
  const relativePath = componentPath.replace(projectRoot + "/", "").replace(/\.tsx?$/, "");

  // Convert relative path to import path (remove .tsx extension)
  const importPath = relativePath.replace(/\.tsx?$/, "");

  return `import type { Meta, StoryObj } from "@storybook/react";
import { ${componentName} } from "./${basename(componentPath, extname(componentPath))}";

const meta = {
  title: "${relativePath.replace(/^src\/presentation\/components\//, "").replace(/\//g, "/")}",
  component: ${componentName},
  tags: ["autodocs"],
} satisfies Meta<typeof ${componentName}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
`;
}

async function findComponentFiles(dir, files = []) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      await findComponentFiles(fullPath, files);
    } else if (entry.isFile() && /\.tsx?$/.test(entry.name)) {
      if (!shouldIgnoreFile(entry.name)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

async function extractComponentName(filePath) {
  const content = await readFile(filePath, "utf-8");

  // Try to find exported component name
  const exportMatch = content.match(/export\s+(?:function|const)\s+(\w+)/);
  if (exportMatch) {
    return exportMatch[1];
  }

  // Fallback to PascalCase filename
  const filename = basename(filePath, extname(filePath));
  return filename
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}

async function ensureStories() {
  try {
    const componentFiles = await findComponentFiles(COMPONENTS_DIR);
    const missingStories = [];
    const createdStories = [];

    for (const componentPath of componentFiles) {
      const storyPath = getExpectedStoryPath(componentPath);

      try {
        await stat(storyPath);
        // Story exists, skip
      } catch {
        // Story doesn't exist, create it
        const componentName = await extractComponentName(componentPath);
        const storyContent = generateStoryStub(componentPath, componentName);

        try {
          await writeFile(storyPath, storyContent, "utf-8");
          createdStories.push(storyPath);
          console.log(`✓ Created: ${storyPath}`);
        } catch (error) {
          missingStories.push({
            component: componentPath,
            story: storyPath,
            error: error.message,
          });
          console.error(`✗ Failed to create: ${storyPath}`, error.message);
        }
      }
    }

    // Generate report
    let report = "# Missing Storybook Stories Report\n\n";
    report += `Generated: ${new Date().toISOString()}\n\n`;

    if (createdStories.length > 0) {
      report += `## Created Story Stubs (${createdStories.length})\n\n`;
      createdStories.forEach((story) => {
        report += `- \`${story}\`\n`;
      });
      report += "\n";
    }

    if (missingStories.length > 0) {
      report += `## Failed to Create (${missingStories.length})\n\n`;
      missingStories.forEach(({ component, story, error }) => {
        report += `- Component: \`${component}\`\n`;
        report += `  Story: \`${story}\`\n`;
        report += `  Error: ${error}\n\n`;
      });
    } else if (createdStories.length === 0) {
      report += "## Status\n\n";
      report += "✓ All components have story files.\n";
    }

    // Ensure report directory exists
    const reportDir = dirname(REPORT_FILE);
    try {
      await stat(reportDir);
    } catch {
      const { mkdir } = await import("fs/promises");
      await mkdir(reportDir, { recursive: true });
    }

    await writeFile(REPORT_FILE, report, "utf-8");
    console.log(`\nReport written to: ${REPORT_FILE}`);

    // Only exit with error if there were failures creating stories
    // Don't fail if stories were successfully created
    if (missingStories.length > 0) {
      console.error(
        `\nError: Failed to create ${missingStories.length} story file(s). Check the report for details.`
      );
      process.exit(1);
    }

    // Success - stories created or already exist
    if (createdStories.length > 0) {
      console.log(`✓ Successfully created ${createdStories.length} story file(s).`);
    }
  } catch (error) {
    console.error("Error ensuring stories:", error);
    process.exit(1);
  }
}

ensureStories();
