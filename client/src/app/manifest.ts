import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Nova Path',
    short_name: 'NovaPath',
    description: 'Mentor-led design and technology career accelerators.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f4f7f9',
    theme_color: '#0f7a72',
    icons: [
      {
        src: '/icons/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      }
    ]
  };
}


