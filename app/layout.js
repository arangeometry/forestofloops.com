export const metadata = {
  title: 'Forest of Loops',
  description: 'Portfolio site for forestofloops.com',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
