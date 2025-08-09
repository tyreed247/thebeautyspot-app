import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Beauty Spot",
  description: "Booking system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
