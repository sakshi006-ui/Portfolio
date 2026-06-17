import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Sakshi Bobade | Full Stack Developer',
  description: 'Full Stack Developer portfolio — React, Next.js, Node.js, Java. Engineering student passionate about building modern web experiences.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
