const myLibrary = [];

function Book(title, author, pages, read) {
  // the constructor...
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
  // take params, create a book then store it in the array
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

addBookToLibrary("War and Peace", "Leo Tolstoy", 1200, false);
//console.log(myLibrary);

function truncText(str) {
  if (str.length > 20) {
    return str.slice(0, 20) + "...";
  } else {
    return str;
  }
}

Book.prototype.changeStt = function() {
    this.read = !this.read;
};

const cards = document.querySelector("#cards");

function cardGenerator(bookTitle, bookAuthor, bookPages, bookRead, bookId) {
    const card = document.createElement("section");
    card.dataset.id = bookId;
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = `Title: ${truncText(bookTitle)}`;
    card.appendChild(title);

    const author = document.createElement("p");
    author.textContent = `Author: ${truncText(bookAuthor)}`;
    card.appendChild(author);

    const pages = document.createElement("p");
    pages.textContent = `Pages: ${truncText(bookPages)}`;
    card.appendChild(pages);

    const read = document.createElement("p");
    read.textContent = `Read: ${bookRead ? "✅" : "❌"}`;
    card.appendChild(read);

    const cardBtns = document.createElement("div");
    cardBtns.classList.add("card-btns");
    card.appendChild(cardBtns);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    cardBtns.appendChild(delBtn);
    delBtn.addEventListener("click", () => {
    myLibrary = myLibrary.filter((book) => card.dataset.id !== book.id);
    displayLibrary(myLibrary);
  });

    const stateBtn = document.createElement("button");
    stateBtn.textContent = bookRead ? "Mark as Unread" : "Mark as Read";
    cardBtns.appendChild(stateBtn);
    stateBtn.addEventListener("click", () => {
        myLibrary.find((book) => {
            if (card.dataset.id === book.id) book.changeStt();
            });
            displayLibrary(myLibrary);
        });

    cards.appendChild(card);
}

function displayLibrary(library) {
    document.querySelector("#cards").replaceChildren();
    for(const book of library){
        cardGenerator(book.title, book.author, book.pages, book.read, book.id);
    }
}

displayLibrary(myLibrary);

const openForm = document.querySelector("#new-book-btn");
const closeForm = document.querySelector('.close-btn');
const modal = document.querySelector('#inputData');

openForm.addEventListener("click", () => {
    modal.showModal()
})

closeForm.addEventListener("click", () => {
    modal.close()
})

const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);
    displayLibrary(myLibrary);

    event.currentTarget.reset();
    modal.close();
})
