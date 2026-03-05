export const metadata = {
  title: 'Tech Innovations Corp',
  description: 'Leading innovators in technology solutions',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
