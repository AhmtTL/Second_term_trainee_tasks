const express = require('express')
const app = express()
const PORT = 3000

const books = [
    { id: 1, title: "Simyacı", author: "Paulo Coelho", year: 1988 },
    { id: 2, title: "1984", author: "George Orwell", year: 1949 },
    { id: 3, title: "Suç ve Ceza", author: "Dostoyevski", year: 1866 },
    { id: 4, title: "Küçük Prens", author: "Antoine de Saint-Exupéry", year: 1943 }
]

app.get('/api/books', (req, res) => {
    res.json(books)
})

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor...`)
})
