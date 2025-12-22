import type { Meta, StoryObj } from "@storybook/react";
import { ErrorState } from "./ErrorState";

const meta = {
  title: "Common/ErrorState",
  component: ErrorState,
  tags: ["autodocs"],
  argTypes: {
    message: {
      control: "text",
      description: "Error message to display",
    },
  },
} satisfies Meta<typeof ErrorState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    message: "An error occurred",
  },
};

export const CustomMessage: Story = {
  args: {
    message: "Failed to load data. Please try again.",
  },
};

