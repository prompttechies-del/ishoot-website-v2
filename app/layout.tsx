import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import BackgroundMusic from "@/components/BackgroundMusic";
import "../src/index.css"; // We'll move it to app/globals.css later or keep it here

export const metadata = {
  title: "ishoot",
  description: "ishoot - Premium content agency delivering exceptional narratives that resonate at scale",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/ean8wif.css" />
      </head>
      <body>
        <TooltipProvider>
          {children}
          <Toaster />
          <Sonner />
          <BackgroundMusic />
        </TooltipProvider>
      </body>
    </html>
  );
}
