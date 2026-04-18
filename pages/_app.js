import { AnimatePresence, motion } from 'framer-motion';
import Head from 'next/head';
import '../styles/globals.css';

export default function App({ Component, pageProps, router }) {
  return (
    <>
      <Head>
        <title>Helpline Central</title>
        <meta name="description" content="Professional helpline management app for support and emergency contacts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <AnimatePresence mode="wait">
        <motion.div
          key={router.route}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
