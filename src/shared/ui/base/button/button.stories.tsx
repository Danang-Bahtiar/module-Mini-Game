import type { Meta, StoryObj } from "@storybook/react";
import {Button} from "./Button";
import { FaSearch, FaExclamationTriangle } from "react-icons/fa";

const meta: Meta<typeof Button> = {
  title: "Shared/ui/base/Button",
  component: Button,
  tags: ["autodocs"], // optional
  argTypes: {
    label: {
        control: "text"
    },
    type: {
      control: "select",
      options: ["primary", "danger", "warning", "secondary", "info"],
    }
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    label: "Search",
    type: "primary",
    onClick: () => alert("Clicked Primary"),
    icon: <FaSearch />,
  },
};

export const Danger: Story = {
  args: {
    label: "Delete",
    type: "danger",
    onClick: () => alert("Clicked Danger"),
    icon: <FaExclamationTriangle />,
  },
};

export const Warning: Story = {
  args: {
    label: "Warning",
    type: "warning",
    onClick: () => alert("Clicked Warning"),
    icon: <FaExclamationTriangle />,
  },
};

export const Secondary: Story = {
  args: {
    label: "Cancel",
    type: "secondary",
    onClick: () => alert("Clicked Secondary"),
    icon: <FaSearch />,
  },
};

export const Info: Story = {
  args: {
    label: "Info",
    type: "info",
    onClick: () => alert("Clicked Info"),
    icon: <FaSearch />,
  },
};
