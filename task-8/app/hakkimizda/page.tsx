import Link from 'next/link'

export default function HakkimizdaPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-green-600 mb-6">
        Hakkımızda 👋
      </h1>
      <p className="text-gray-600 text-lg mb-4 max-w-md text-center">
        Biz Next.js öğrenen geliştiricileriz! 
        Bu site TypeScript ve Tailwind CSS ile yapılmıştır.
      </p>
      <div className="flex gap-4 mt-6">
        <Link href="/"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Ana Sayfa
        </Link>
        <Link href="/iletisim"
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          İletişim
        </Link>
      </div>
    </main>
  )
}
