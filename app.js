const {loadBooks}=require('./modules/bookManager')
const {getBookById}=require('./modules/bookManager')
const {createBook}=require('./modules/bookManager')
const {deleteBook}=require('./modules/bookManager')

// loadBooks()

async function main() {

    // console.log("📘 All books:");
    // console.log(await getAllBooks());

    console.log("📘 Book with ID = 1:");
    console.log(await getBookById(1));

    // console.log("➕ Creating a new book...");
    // const newBook = await createBook({+
    //     title: "new book title",
    //     year: 2024,
    //     price: 19.99
    // });
    // console.log(newBook);

    // console.log("✏️ Updating book 1...");
    // console.log(await updateBook(1, {
    //     title: "updated title",
    //     year: 1999,
    //     price: 9.99
    // }));

    // console.log("🔧 Patching book 1...");
    // console.log(await patchBook(1, {
    //     price: 7.50
    // }));

    // console.log("🗑️ Deleting book 7...");
    // console.log(await deleteBook(7));
}




main();
