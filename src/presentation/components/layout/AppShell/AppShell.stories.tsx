import type { Meta, StoryObj } from "@storybook/react";
import { AppShell } from "./AppShell";

const meta = {
  title: "Layout/AppShell",
  component: AppShell,
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title displayed in the app bar",
    },
  },
} satisfies Meta<typeof AppShell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "App",
    children: <div>Page content goes here</div>,
  },
};

export const CustomTitle: Story = {
  args: {
    title: "Dashboard",
    children: <div>Dashboard content</div>,
  },
};

