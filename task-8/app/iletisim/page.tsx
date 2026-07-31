import Link from 'next/link'

export default function IletisimPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-purple-600 mb-6">
        İletişim 📬
      </h1>
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">
            İsim
          </label>
          <input
            type="text"
            placeholder="Adınızı girin"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500 placeholder:text-gray-300 text-gray-800"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="Email adresinizi girin"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500 placeholder:text-gray-300 text-gray-800"
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 font-bold mb-2">
            Mesaj
          </label>
          <textarea
            placeholder="Mesajınızı girin"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-purple-500 h-32 placeholder:text-gray-300 text-gray-800"
          />
        </div>
        <button className="w-full bg-purple-500 text-white py-3 rounded-lg hover:bg-purple-700 font-bold">
          Gönder
        </button>
      </div>
      <div className="flex gap-4 mt-6">
        <Link href="/"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Ana Sayfa
        </Link>
        <Link href="/hakkimizda"
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-700">
          Hakkımızda
        </Link>
      </div>
    </main>
  )
}
