import { Inter, Anton, Rock_Salt } from 'next/font/google';
import '../styles/globals.scss';
import { GDPRProvider } from '../contexts/GDPRContext';
import GDPRCompliance from '../components/GDPRCompliance';
import GoogleAnalytics from '../components/GoogleAnalytics';
import { JarvisProvider } from '../contexts/JarvisContext';

// Optional display keeps late font responses from reflowing the initial viewport.
const inter = Inter({ subsets: ['latin'], display: 'optional' });
const anton = Anton({ subsets: ['latin'], weight: '400', display: 'optional' });
const rockSalt = Rock_Salt({ subsets: ['latin'], weight: '400', display: 'swap', preload: false });

export default function App({ Component, pageProps }) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-inter: ${inter.style.fontFamily};
          --font-anton: ${anton.style.fontFamily};
          --font-rock-salt: ${rockSalt.style.fontFamily};
        }
      `}</style>
      <GDPRProvider>
        <GoogleAnalytics />
        <JarvisProvider>
          <Component {...pageProps} />
        </JarvisProvider>
        <GDPRCompliance />
      </GDPRProvider>
    </>
  );
}
