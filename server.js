// Ce serveur fournira :
// GET /books → liste complète
// GET /books/:id → un livre par id
// POST /books → création d’un livre
// PUT /books/:id → modification complète
// PATCH /books/:id → modification partielle
// DELETE /books/:id → suppression
// GET /search?q= → recherche
// GET /books/year/:year → livres par année
// GET /books/price?min=&max= → prix min/max

const express = require("express");
const bodyParser = require("body-parser");
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    patchBook,
    deleteBook,
    searchBooks,
    getBooksByYear,
    getBooksByPriceRange
} = require("./modules/bookManager");

const app = express();
app.use(bodyParser.json());

app.get("/books", async (req, res) => {
    const books = await getAllBooks();
    res.json(books);
});
app.get("/books/price", async (req, res) => {
    const min = Number(req.query.min) || 0;
    const max = Number(req.query.max) || Number.MAX_VALUE;

    const results = await getBooksByPriceRange(min, max);
    res.json(results);
});


app.get("/books/:id", async (req, res) => {
    const id = Number(req.params.id);
    const book = await getBookById(id);

    if (!book) {
        return res.status(404).json({ error: "Livre non trouvé" });
    }

    res.json(book);
});


app.post("/books", async (req, res) => {
    const newBook = await createBook(req.body);
    res.status(201).json(newBook);
});

app.put("/books/:id", async (req, res) => {
    const id = Number(req.params.id);
    const updated = await updateBook(id, req.body);

    if (!updated) {
        return res.status(404).json({ error: "Livre non trouvé" });
    }

    res.json(updated);
});

app.patch("/books/:id", async (req, res) => {
    const id = Number(req.params.id);
    const updated = await patchBook(id, req.body);

    if (!updated) {
        return res.status(404).json({ error: "Livre non trouvé" });
    }

    res.json(updated);
});

app.delete("/books/:id", async (req, res) => {
    const id = Number(req.params.id);
    const deleted = await deleteBook(id);

    if (!deleted) {
        return res.status(404).json({ error: "Livre non trouvé" });
    }

    res.json({ message: "Livre supprimé avec succès" });
});

app.get("/search", async (req, res) => {
    const q = req.query.q;
    if (!q) {
        return res.status(400).json({ error: "Paramètre q manquant" });
    }

    const results = await searchBooks(q);
    res.json(results);
});

app.get("/books/year/:year", async (req, res) => {
    const year = Number(req.params.year);
    const books = await getBooksByYear(year);
    res.json(books);
});



const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});
