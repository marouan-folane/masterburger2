import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/Cart/CartDrawer";

const inter = Inter({
    variable: "--font-sans",
    subsets: ["latin"],
    display: 'swap',
});

const playfair = Playfair_Display({
    variable: "--font-serif",
    subsets: ["latin"],
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        default: "Master Burger | Gourmet Burgers & Tacos Marrakech",
        template: "%s | Master Burger"
    },
    description: "Master Burger Marrakech offers the best gourmet burgers, tacos, and poutines. Fresh ingredients, homemade recipes, and fast delivery in Marrakech. Open until 3 AM.",
    keywords: ["Master Burger", "Marrakech Burger", "Best Burger Marrakech", "Livraison Burger Marrakech", "Fast Food Marrakech", "Halal Burger Marrakech", "Gourmet Tacos Marrakech", "Poutine Morocco"],
    authors: [{ name: "Master Burger Team" }],
    creator: "Master Burger",
    publisher: "Master Burger",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    metadataBase: new URL('https://masterburger.me'),
    alternates: {
        canonical: '/',
    },
    openGraph: {
        title: "Master Burger | Gourmet Burgers & Tacos Marrakech",
        description: "Experience the ultimate taste of gourmet burgers and signature tacos in the heart of Marrakech.",
        url: 'https://masterburger.me',
        siteName: 'Master Burger',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Master Burger Signature Selection',
            },
        ],
        locale: 'fr_FR',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: "Master Burger | Gourmet Burgers Marrakech",
        description: "Fresh burgers, bold flavors, and recipes mastered to perfection.",
        images: ['/og-image.jpg'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    manifest: '/manifest.json',
    appleWebApp: {
        title: 'Master Burger',
        statusBarStyle: 'default',
        capable: true,
    },
};

export const viewport = {
    themeColor: '#0F172A',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body
                className={`${inter.variable} ${playfair.variable} min-h-screen bg-cream-50 font-sans text-navy-900 selection:bg-navy-900 selection:text-white antialiased`}
            >
                <CartProvider>
                    {children}
                    <CartDrawer />
                </CartProvider>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').then(function(registration) {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                  }, function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  });
                });
              }
            `,
                    }}
                />
            </body>
        </html>
    );
}
