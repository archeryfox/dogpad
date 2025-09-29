import type { Meta, StoryObj } from '@storybook/react';
import Input from './Input';
import { Search, Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import { Box } from '@mui/material';

const meta: Meta<typeof Input> = {
  title: 'Shared/UI/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: { type: 'text' },
    },
    error: {
      control: { type: 'text' },
    },
    helperText: {
      control: { type: 'text' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    required: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    label: 'Basic Input',
    placeholder: 'Enter text here...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Password',
    type: 'password',
    helperText: 'Password must be at least 8 characters long',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
  },
};

export const WithLeftIcon: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    leftIcon: <Search />,
  },
};

export const WithRightIcon: Story = {
  args: {
    label: 'Password',
    type: 'password',
    rightIcon: <Visibility />,
  },
};

export const WithBothIcons: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search users...',
    leftIcon: <Search />,
    rightIcon: <VisibilityOff />,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    value: 'This field is disabled',
    disabled: true,
  },
};

export const Required: Story = {
  args: {
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
  },
};

export const Multiline: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter description...',
    multiline: true,
    rows: 4,
  },
};

export const LoginForm: Story = {
  render: () => (
    <Box sx={{ width: 400, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        leftIcon={<Email />}
        required
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        leftIcon={<Lock />}
        rightIcon={<Visibility />}
        required
      />
    </Box>
  ),
};

export const SearchForm: Story = {
  render: () => (
    <Box sx={{ width: 400 }}>
      <Input
        label="Search Events"
        placeholder="Search for events..."
        leftIcon={<Search />}
        helperText="Search by event name, location, or category"
      />
    </Box>
  ),
};

export const FormWithValidation: Story = {
  render: () => (
    <Box sx={{ width: 400, display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Input
        label="Username"
        placeholder="Enter username"
        helperText="Username must be unique"
      />
      <Input
        label="Email"
        type="email"
        placeholder="Enter email"
        error="Invalid email format"
      />
      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        helperText="Password must be at least 8 characters"
      />
    </Box>
  ),
};
