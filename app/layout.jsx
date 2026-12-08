import "./globals.css";
import ServiceWorker from "@/components/ServiceWorker";
import AIAssistant from "@/components/AIAssistant";

export const metadata = {
  title: "VAHANOVA — Every journey, taken care of.",
  description:
    "Find vehicle servicing and roadside assistance, connect with service providers and keep your digital vehicle history organised with VAHANOVA.",
  applicationName: "VAHANOVA",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "VAHANOVA",
    statusBarStyle: "default",
  },
};

export const viewport = {
  themeColor: "#F5F8F6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5F8F6] text-[#203A46] antialiased">
        {children}
        <AIAssistant />
        <ServiceWorker />
      </body>
    </html>
  );
}
