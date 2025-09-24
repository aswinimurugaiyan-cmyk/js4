// ===========================
// Library Book Management System
// ===========================

// ---- Global Scope ----
let books = []; // global array to store books

// ---- Hoisting Demo ----
console.log("\nCalling hoisted function before definition:");
listBooks(); // function declaration hoisting

// Variable hoisting differences
console.log("Hoisted var:", hoistedVar); // undefined
var hoistedVar = "I am hoisted";

let notHoisted; // will be undefined until assigned
const constVar = "Cannot access before declaration"; // const not hoisted

// ---- Functions ----

// 1. Add Book (default parameters)
function addBook(title = "Unknown", author = "Unknown", available = true) {
    const book = { title, author, available };
    books.push(book); // push() array method
    console.log(`📚 Book added: ${title} by ${author}`);
}

// 2. Issue Book
function issueBook(title) {
    for (let i = 0; i < books.length; i++) {
        if (books[i].title === title && books[i].available) {
            books[i].available = false;
            console.log(`✅ Book issued: ${title}`);
            return;
        }
    }
    console.log("❌ Book not available or not found");
}

// 3. Return Book
function returnBook(title) {
    const book = books.find(b => b.title === title); // find() array method
    if (book) {
        book.available = true;
        console.log(`🔄 Book returned: ${title}`);
    } else {
        console.log("❌ Book not found");
    }
}

// 4. Search Book
function searchBook(title) {
    return books.includes(books.find(b => b.title === title)); // includes() + find() array methods
}

// 5. List Books
function listBooks() {
    console.log("\n📖 All Books in Library:");
    books.forEach(b => console.log(`${b.title} by ${b.author} | Available: ${b.available}`)); // forEach()
}

// Additional Array Method Examples
function availableBooks() {
    return books.filter(b => b.available); // filter()
}

function bookTitles() {
    return books.map(b => b.title); // map()
}

function totalIssuedBooks() {
    return books.reduce((count, b) => !b.available ? count + 1 : count, 0); // reduce()
}

function allReturned() {
    return books.every(b => b.available); // every()
}

// ---- Example Usage ----
addBook("Harry Potter", "J.K. Rowling");
addBook("The Alchemist", "Paulo Coelho");
addBook("1984", "George Orwell");

issueBook("Harry Potter");
issueBook("1984");

console.log("\nAvailable Books:", availableBooks());
console.log("All Book Titles:", bookTitles());
console.log("Total Issued Books:", totalIssuedBooks());
console.log("All Returned?", allReturned());

returnBook("1984");
listBooks();
