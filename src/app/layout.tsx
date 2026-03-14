import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Michael A Laundromat | Your Neighborhood Laundromat in Austin, TX",
  description:
    "Owner-operated laundromat in the Zilker neighborhood of Austin, TX. Self-service coin laundry, wash & fold, large commercial washers. Open 7 days a week.",
  keywords:
    "laundromat, Austin TX, Zilker, wash and fold, coin laundry, self-service laundry, Michael A Laundromat",
  openGraph: {
    title: "Michael A Laundromat | Zilker Neighborhood, Austin TX",
    description:
      "Your trusted neighborhood laundromat. Self-service & wash-and-fold. Open daily 6:30 AM – 10:30 PM.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
