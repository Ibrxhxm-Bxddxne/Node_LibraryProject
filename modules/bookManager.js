const { readFile, writeFile } = require('fs/promises');
const path = require('path');

const BOOKS_FILE = path.join(__dirname, "../data/books.json");

async function loadBooks() {
    const data = await readFile(BOOKS_FILE, 'utf-8');
    return JSON.parse(data);
}

async function saveBooks(books) {
    await writeFile(BOOKS_FILE, JSON.stringify(books, null, 4));
}

async function getAllBooks() {
    return await loadBooks();
}

async function getBookById(id) {
    const books = await loadBooks();
    return books.find(book => Number(book.id) === Number(id)) || null;
}

async function createBook(bookData) {
    const books = await loadBooks();
    const newId = books.length ? Math.max(...books.map(b => Number(b.id))) + 1 : 1;

    const newBook = { id: newId, ...bookData };
    books.push(newBook);
    await saveBooks(books);

    return newBook;
}
async function deleteBook(id) {
    const books = await loadBooks();

    const newList = books.filter(book => Number(book.id) !== Number(id));
    if (newList.length === books.length) {
        return false;
    }

    await saveBooks(newList);
    return true;
}


async function updateBook(id, updatedData) {
    const books = await loadBooks();
    const index = books.findIndex(book => Number(book.id) === Number(id));

    if (index === -1) return null;

    books[index] = { id: Number(id), ...updatedData };
    await saveBooks(books);

    return books[index];
}
async function getBooksByPriceRange(min, max) {
    const books = await loadBooks();
    return books.filter(book => book.price >= min && book.price <= max);
}


module.exports = {
    loadBooks,
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
    getBooksByPriceRange
};
