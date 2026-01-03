import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { SessionProvider } from "next-auth/react"

// since first thing which renders is app.tsx so we injected sessionprovider here 
// it will render sessionprovider to all pages and then index.tsx will render the component
export default function App({ Component, pageProps }: AppProps) {
  return  <SessionProvider session={pageProps.session}>
    <Component {...pageProps} />
  </SessionProvider>
}
