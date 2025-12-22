import './globals.css'

export const metadata = {
  title: 'ExomindV - AI Voice Bots for Customer Support',
  description: 'Transform your customer support with AI-powered voice bots for messengers and telephony. Turnkey solutions with telephony, servers, CRM, and full support.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
