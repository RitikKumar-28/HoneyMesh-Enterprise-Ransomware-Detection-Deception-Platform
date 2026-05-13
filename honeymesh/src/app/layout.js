import './globals.css';

export const metadata = {
  title: 'HoneyMesh — Enterprise Ransomware Detection & Deception Platform',
  description: 'Real-time ransomware detection using canary files, honeypot services, and AI-powered threat intelligence. Built for Enterprise SOC teams and MSSPs.',
  keywords: 'ransomware detection, honeypot, canary files, deception technology, SOC, SIEM, cybersecurity',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
