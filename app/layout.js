import "./globals.css";

export const metadata = {
  title: "Deer Designer Family Law | Board-Certified Specialists in NC",
  description:
    "Divorce & Family Law Attorneys Serving Durham, Raleigh, Cary, the Triangle, and Throughout North Carolina. Led by Board-Certified Specialists.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#16191F",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
