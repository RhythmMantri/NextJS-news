import './globals.css';

export const metadata = {
  title: 'NextNews',
  description: 'Latest and archived news from NextNews.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
