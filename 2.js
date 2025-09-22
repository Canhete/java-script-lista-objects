/* Part II
    Create an object book with title, author and pages.
    Print the title in lowercase.
    Add an array property keywords (3 words).
    Check if "magic* exists;
    Check the position of romance in the keywords property;
    Select all the book titles the start with the letter A.
    Select only books with more than 200 pages.
    Destructure book to extract title print:

    "The book Harry Potter has 500 pages"

    Update pages by multiplying it by 2.
    Add a property actors (array of names). Use .join(", ") to print all actors.
    Use Object.keys(movie) to show all the keys.
    Use Object.values(movie) and find the type of each value with typeof.
*/

var book = {
	title: "Alice no País das Maravilhas",
	author: "Lewis Carroll",
	pages: 136,
};

console.log(book.title.toLowerCase());

book.property = ["Romance", "Aventura", "Clássico"];

console.log(book.property.includes("magic"));

console.log(book.property.indexOf("Romance"));

book = [
	{ title: "Alice no País das Maravilhas", pages: 136 },
	{ title: "Harry Potter", pages: 240 },
	{ title: "Orgulho e Preconceito", pages: 130 },
	{ title: "A Espera de um Milagre", pages: 180 },
];

const startsWithA = book.filter((a) => a.title.startsWith("A"));
console.log(startsWithA);

const biggerThan200Pages = book.filter((a) => a.pages > 200);
console.log(biggerThan200Pages);

const { title, pages } = book;
console.log(`O livro ${title} tem ${pages} páginas`);

var paginas = book.pages;
paginas *= 2;

console.log(paginas);

book.actors = ["Alice", "Lebre", "Gato Risonho", "Lagarta", "Rainha de Copas"];

console.log(book.actors.join(", "));

const movie = {
	title: "Shrek",
	producer: "Dreamworks",
	year: 2006,
	genre: "Comedy",
};

console.log(Object.keys(movie));

Object.values(movie).forEach((value) => {
	console.log(value + ":", typeof value);
});
