import './globals.css'

export const metadata = {
  title: '海事中文',
  description: 'Maritime Chinese HSK 2-3',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  )
}
