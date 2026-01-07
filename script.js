import { prisma } from './lib/prisma';
// CREATE
async function createBook() {
    const book = await prisma.book.create({
        data: {
            id: 5,
            title: 'The Pragmatic Programmer',
            author: 'Andrew Hunt',
            status: 'available',
        },
    });
    console.log('Created book:', book);
}
// READ ALL
async function getAllBooks() {
    const books = await prisma.book.findMany();
    console.log('All books:', books);
}
// READ ONE
async function getBookById(id) {
    const book = await prisma.book.findUnique({
        where: { id },
    });
    console.log('Book:', book);
}
// UPDATE
async function updateBook(id) {
    const book = await prisma.book.update({
        where: { id },
        data: {
            status: 'borrowed',
        },
    });
    console.log('Updated book:', book);
}
// DELETE
async function deleteBook(id) {
    const book = await prisma.book.delete({
        where: { id },
    });
    console.log('Deleted book:', book);
}
async function main() {
    await createBook();
    await getAllBooks();
    await getBookById(1);
    await updateBook(1);
    await deleteBook(5);
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
