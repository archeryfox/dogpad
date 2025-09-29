import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';
import Button from '../Button';
import { Typography, Box } from '@mui/material';
import { Event, LocationOn, Schedule } from '@mui/icons-material';

const meta: Meta<typeof Card> = {
  title: 'Shared/UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
    },
    subtitle: {
      control: { type: 'text' },
    },
    animated: {
      control: { type: 'boolean' },
    },
    hoverable: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    title: 'Basic Card',
    children: (
      <Typography variant="body1">
        This is a basic card with some content. It demonstrates the default styling and behavior.
      </Typography>
    ),
  },
};

export const WithSubtitle: Story = {
  args: {
    title: 'Event Card',
    subtitle: 'Upcoming Event',
    children: (
      <Box>
        <Typography variant="body1" gutterBottom>
          React Conference 2024
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Join us for an amazing conference about React development and best practices.
        </Typography>
      </Box>
    ),
  },
};

export const WithActions: Story = {
  args: {
    title: 'Event Details',
    subtitle: 'Conference',
    children: (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Schedule sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2">Dec 15, 2024</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <LocationOn sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2">Moscow, Russia</Typography>
        </Box>
        <Typography variant="body1" sx={{ mt: 2 }}>
          Learn about the latest React features and best practices from industry experts.
        </Typography>
      </Box>
    ),
    actions: (
      <>
        <Button variant="secondary" size="small">Cancel</Button>
        <Button variant="primary" size="small">Register</Button>
      </>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    title: 'Hoverable Card',
    subtitle: 'Hover to see effect',
    hoverable: true,
    children: (
      <Typography variant="body1">
        This card has a hover effect. Move your mouse over it to see the animation.
      </Typography>
    ),
  },
};

export const WithoutAnimation: Story = {
  args: {
    title: 'Static Card',
    subtitle: 'No animations',
    animated: false,
    children: (
      <Typography variant="body1">
        This card doesn't have any entrance animations.
      </Typography>
    ),
  },
};

export const EventCard: Story = {
  args: {
    title: 'Tech Meetup',
    subtitle: 'Networking Event',
    hoverable: true,
    children: (
      <Box>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Event sx={{ mr: 1, color: 'primary.main' }} />
          <Typography variant="h6">React & TypeScript Workshop</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Hands-on workshop covering advanced React patterns and TypeScript integration.
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="caption" sx={{ 
            bgcolor: 'primary.light', 
            color: 'primary.contrastText', 
            px: 1, 
            py: 0.5, 
            borderRadius: 1 
          }}>
            React
          </Typography>
          <Typography variant="caption" sx={{ 
            bgcolor: 'secondary.light', 
            color: 'secondary.contrastText', 
            px: 1, 
            py: 0.5, 
            borderRadius: 1 
          }}>
            TypeScript
          </Typography>
        </Box>
      </Box>
    ),
    actions: (
      <>
        <Button variant="secondary" size="small">Details</Button>
        <Button variant="primary" size="small">Join</Button>
      </>
    ),
  },
};

export const CardGrid: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 3 }}>
      <Card title="Card 1" hoverable>
        <Typography variant="body1">First card content</Typography>
      </Card>
      <Card title="Card 2" hoverable>
        <Typography variant="body1">Second card content</Typography>
      </Card>
      <Card title="Card 3" hoverable>
        <Typography variant="body1">Third card content</Typography>
      </Card>
    </Box>
  ),
};
