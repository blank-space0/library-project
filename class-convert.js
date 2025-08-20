document.addEventListener("DOMContentLoaded",() => {
    // library obj template to hold our books
    class Library {
        #_library = [];

        get library() {
            return this.#_library;
        }

        addBook(book) {
            this.#_library.push(book);
        }

        /*
        goes through each book in our _library
        compares each id from book (the id prop we defined)
        compares to the id prop we pass to it
        if there is a match, we remove it from the lib
        */
        removeBookFromLibrary(bookID) {
            const idx = this.#_library.findIndex(b => b.id === bookID)
            if (idx !== -1) {
                this.#_library.splice(idx, 1);
            }
        }
    }

    // book object template to define our books
    class Book {
        constructor(title, author, pages, read, id) {
            this.title = title;
            this.author = author;
            this.pages = pages;
            this.read = read;
            this.id = id;
        }

        toggleRead() {
            this.read = !this.read;
        }
    }

    // all dom manipulation is controlled by this class
    class DomManip {
        constructor(modal, form, addBtn, exitBtn, library) {
            this.modal = modal;
            this.form = form;
            this.addBtn = addBtn;
            this.exitBtn = exitBtn;
            this.library = library;

            this.init(); // adds all the event listeners we need
        }

        init() {
            this.addBtn.addEventListener("click", () => this.showModal());
            this.exitBtn.addEventListener("click", () => this.hideModal());

            // we need to manually do some parsing
            // since by default, we try to do a get/post request
            // this overrides that, and lets us do custom logic
            this.form.addEventListener("submit", (e) => {
                e.preventDefault();

                const json = {
                    title: this.form.title.value,
                    author: this.form.author.value,
                    pages: parseInt(this.form.pages.value),
                    read: this.form.read.checked
                }

                const book = new Book(json.title, json.author, json.pages, json.read, crypto.randomUUID());
                this.library.addBook(book);
                this.render(book);
                this.form.reset();
                this.hideModal();
            });
        }

        showModal() {
            this.modal.classList.remove("hidden");
        }

        hideModal() {
            this.modal.classList.add("hidden");
        }

        render(book) {
            const elem = (tag, cls, txt) => {
                const element = document.createElement(tag);
                if (cls) element.className = cls;
                if (txt) element.textContent = txt;
                return element;
            }

            const card = elem("div", "card");

            const title = elem("p");
            const titleContent = elem("strong", null, `Title: ${book.title}`);
            title.append(titleContent);

            const author = elem("p", null, `Author: ${book.author}`);

            const pages = elem("p", null, `Page count: ${book.pages}`);

            const read = elem("button", "btn read", book.read ? "Has read": "Has not read");
            read.classList.toggle("read-true", book.read);
            read.classList.toggle("read-false", !book.read);

            const remove = elem("button", "btn", "Remove");

            read.onclick = () => {
                book.toggleRead();
                read.textContent = book.read ? "Has read" : "Has not read";
                read.classList.toggle("read-true", book.read);
                read.classList.toggle("read-false", !book.read);
            }

            remove.onclick = () => {
                this.library.removeBookFromLibrary(book.id);
                card.remove();
            }
            
            card.append(title, author, pages, read, remove);
            document.querySelector(".lower").append(card);
        }
    }

    const modal = document.querySelector(".modal");
    const form = document.getElementById("book-form");
    const addBtn = document.querySelector(".add");
    const exitBtn = document.querySelector(".close");

    const library = new Library();
    const ui = new DomManip(modal, form, addBtn, exitBtn, library);
});