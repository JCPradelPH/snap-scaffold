import type { Meta, StoryObj } from "@storybook/react";
import { TestComponent } from "./TestComponent";

const meta = {
  title: "common/TestComponent/TestComponent",
  component: TestComponent,
  tags: ["autodocs"],
} satisfies Meta<typeof TestComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};
