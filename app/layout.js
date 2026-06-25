import "./globals.css";

export const metadata = {
  title: "Ubuntu Connect — Find Your People in Nairobi",
  description: "AI-powered human connection. Rooted in Ubuntu. Starting in Nairobi, Kenya.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
