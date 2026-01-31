import type { Metadata, Viewport } from "next"
import { Roboto } from "next/font/google"
import { Suspense } from "react"
import dynamic from "next/dynamic"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import ModernHeader from "@/components/header"
import NativeScrollProvider from "@/app/providers/NativeScrollProvider"
import ErrorBoundary from "@/components/error-boundary"
import RootErrorFallback from "@/components/root-error-fallback"

// Lazy load Footer since it's below the fold
// Note: Footer uses usePathname() which requires Suspense boundary
const ModernFooter = dynamic(() => import("@/components/footer"), {
  ssr: true, // Keep SSR for SEO
  loading: () => <div className="h-32 bg-white" /> // Placeholder height
})

// Optimize font loading - minimal weights for faster loading
const roboto = Roboto({ 
  subsets: ["latin"], 
  weight: ["400"], // Only regular weight - bold can use font-weight: 700
  display: "swap", // Show fallback immediately, swap when font loads
  preload: false, // Disable preload to reduce initial load
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
  variable: '--font-roboto',
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#ffffff",
}

export const metadata: Metadata = {
  title: "Tanti - Intelligent Building Systems & LMS",
  description: "Comprehensive automation solutions for residential, commercial, and security needs. Smart building systems and lighting management.",
  icons: {
    icon: "/tanti-favicon.svg",
    shortcut: "/tanti-favicon.svg",
    apple: "/icon.svg",
  },
  manifest: "/site.webmanifest",
  generator: "Mohamed Djoudir",
  openGraph: {
    title: "Tanti - Intelligent Building Systems & LMS",
    description: "Comprehensive automation solutions for residential, commercial, and security needs. Smart building systems and lighting management.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Scroll restoration: ScrollRestorationProvider (manual save/restore for client-side nav) */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="apple-mobile-web-app-status-bar-style" content="white" />
        {/* Critical resource hints - optimized for instant loading - moved below for better ordering */}
        
        {/* Preload only critical above-the-fold resources */}
        {/* No preload for logo - avoids "preloaded but not used" warning on static host */}
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        
        {/* Preconnect for faster font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Development mode: Optimized cache clearing - deferred for better performance */}
        {process.env.NODE_ENV === 'development' && (
          <>
            <meta httpEquiv="Cache-Control" content="no-cache, no-store, must-revalidate" />
            <meta httpEquiv="Pragma" content="no-cache" />
            <meta httpEquiv="Expires" content="0" />
            <script
              defer
              dangerouslySetInnerHTML={{
                __html: `
                  (function() {
                    // Defer cache clearing to not block initial page load
                    setTimeout(function() {
                      // Clear caches in development (non-blocking)
                      if ('caches' in window) {
                        caches.keys().then(function(names) {
                          for (let name of names) {
                            caches.delete(name);
                          }
                        });
                      }
                      
                      // Unregister service workers (non-blocking)
                      if ('serviceWorker' in navigator) {
                        navigator.serviceWorker.getRegistrations().then(function(registrations) {
                          for(let registration of registrations) {
                            registration.unregister();
                          }
                        });
                      }
                      
                      // Clear sessionStorage of old data (non-blocking)
                      try {
                        const keys = Object.keys(sessionStorage);
                        keys.forEach(key => {
                          if (key.includes('residential') || key.includes('features')) {
                            sessionStorage.removeItem(key);
                          }
                        });
                      } catch(e) {}
                    }, 1000); // Wait 1s after page load to not interfere with initial render
                  })();
                `,
              }}
            />
          </>
        )}
        {/* No prefetch - avoids 404s on static hosting when pages are served as .html */}
        {/* Add any other head tags if needed, metadata object handles common ones */}
      </head>
      <body className={`${roboto.variable} ${roboto.className} text-black bg-white`} suppressHydrationWarning>
        <ErrorBoundary fallback={<RootErrorFallback />}>
          <Suspense fallback={null}>
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              enableSystem={false}
              disableTransitionOnChange
            >
              <NativeScrollProvider>
                <ModernHeader />
                <main className="bg-white pt-[60px] min-h-screen">{children}</main>
                <Suspense fallback={<div className="h-32 bg-white" />}>
                  <ModernFooter />
                </Suspense>
              </NativeScrollProvider>
            </ThemeProvider>
          </Suspense>
        </ErrorBoundary>
      </body>
    </html>
  )
}