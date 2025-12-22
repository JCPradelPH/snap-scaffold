import type { Meta, StoryObj } from "@storybook/react";
import { Guard } from "./Guard";

const meta = {
  title: "Common/Guard",
  component: Guard,
  tags: ["autodocs"],
} satisfies Meta<typeof Guard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <div>Protected content</div>,
  },
};

