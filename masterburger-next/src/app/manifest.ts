import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Master Burger',
        short_name: 'MB Admin',
        description: 'The best burger in Marrakech',
        start_url: '/',
        display: 'standalone',
        background_color: '#FDFCF7',
        theme_color: '#0F172A',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    }
}
