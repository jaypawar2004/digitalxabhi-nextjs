import "./globals.css";

export const metadata = {
  title: "DigitalXAbhi | Performance Marketing That Drives Growth",
  description:
    "DigitalXAbhi helps businesses grow through Meta Ads, Google Ads, lead generation and performance marketing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
