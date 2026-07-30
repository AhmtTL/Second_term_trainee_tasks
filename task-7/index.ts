import express, { Request, Response } from 'express'

const app = express()
const PORT: number = 3000

// 📌 TypeScript Interface - Kitap tipi tanımladık
interface Book {
    id: number
    title: string
    author: string
    year: number
}

// 📌 Kitap dizisini Book tipiyle tanımladık
const books: Book[] = [
    { id: 1, title: "Simyacı", author: "Paulo Coelho", year: 1988 },
    { id: 2, title: "1984", author: "George Orwell", year: 1949 },
    { id: 3, title: "Suç ve Ceza", author: "Dostoyevski", year: 1866 },
    { id: 4, title: "Küçük Prens", author: "Antoine de Saint-Exupéry", year: 1943 }
]

// 📌 Request ve Response tipleri tanımlandı
app.get('/api/books', (req: Request, res: Response) => {
    res.json(books)
})

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor...`)
})
