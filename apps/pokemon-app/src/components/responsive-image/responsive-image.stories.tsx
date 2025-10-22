import type { Meta, StoryObj } from '@storybook/react-vite';
import ResponsiveImage from './index';

// Create a wrapper component for better Storybook integration
const ResponsiveImageDemo = () => <div>ResponsiveImage Components</div>;

const meta = {
  title: 'Components/ResponsiveImage',
  component: ResponsiveImageDemo,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A responsive image component that uses composition with Picture, Source, and Image components for flexible usage.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ResponsiveImageDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ResponsiveImage.Picture className="max-w-md rounded-lg shadow-lg">
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/800/600"
        media="(min-width: 768px)"
      />
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/400/300"
        media="(max-width: 767px)"
      />
      <ResponsiveImage.Image
        src="https://picsum.photos/600/450"
        alt="A beautiful landscape image"
      />
    </ResponsiveImage.Picture>
  ),
};


export const MultipleBreakpoints: Story = {
  render: () => (
    <ResponsiveImage.Picture className="w-full max-w-4xl rounded-lg">
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/1200/600"
        media="(min-width: 1024px)"
      />
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/800/600"
        media="(min-width: 768px)"
      />
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/400/400"
        media="(max-width: 767px)"
      />
      <ResponsiveImage.Image
        src="https://picsum.photos/800/600"
        alt="Responsive image with multiple breakpoints"
      />
    </ResponsiveImage.Picture>
  ),
};

export const WithSizes: Story = {
  render: () => (
    <ResponsiveImage.Picture className="w-full max-w-2xl">
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/1200/800"
        media="(min-width: 768px)"
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <ResponsiveImage.Source
        srcSet="https://picsum.photos/600/600"
        media="(max-width: 767px)"
        sizes="100vw"
      />
      <ResponsiveImage.Image
        src="https://picsum.photos/800/600"
        alt="Image with sizes attribute"
      />
    </ResponsiveImage.Picture>
  ),
};
