import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Ana Sayfa 🏠
      </h1>
      <p className="text-gray-600 text-lg mb-8">
        Next.js ile yapılmış çok sayfalı siteye hoş geldiniz!
      </p>
      <div className="flex gap-4">
        <Link href="/hakkimizda"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Hakkımızda
        </Link>
        <Link href="/iletisim"
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          İletişim
        </Link>
      </div>
    </main>
  )
}
