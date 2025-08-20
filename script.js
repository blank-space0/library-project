document.addEventListener("DOMContentLoaded", () => {
  const library = [];

  function Book(title, author, pages, read, id) {
      this.title = title;
      this.author = author;
      this.pages = pages;
      this.read = read;
      this.id = id;
  }

  Book.prototype.toggleRead = function() {
      this.read = !this.read;
  }

  Book.prototype.removeBookFromLibrary = function() {
      const idx = library.findIndex(b => b.id === this.id);
      if (idx !== -1) {
          library.splice(idx, 1);
      }
  }

  const modal = document.querySelector(".modal");
  const form = document.getElementById("book-form");
  const addBtn = document.querySelector(".add");
  const exitBtn = document.querySelector(".close");

  addBtn.onclick = () => {
      modal.classList.remove("hidden")
  }

  exitBtn.onclick = () => {
      modal.classList.add("hidden");
  }

  document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
          modal.classList.add("hidden");
      }
  });

  modal.addEventListener("click", (e) => {
      if (e.target === modal) {
          modal.classList.add("hidden");
      }
  });

  function addBookToLibrary(title, author, pages, read) {
      const book = new Book(title, author, pages, read, crypto.randomUUID());
      library.push(book);
      renderCard(book);
  }

  function renderCard(book) {
      const elem = (tag, cls, txt) => {
          const element = document.createElement(tag);
          if (cls) element.className = cls;
          if (txt) element.textContent = txt;
          return element;
      }

      // build the card safely, without innerHTML
      const card = elem("div", "card");

      const title = elem("p");
      const titleContent = elem("strong", null, `Title: ${book.title}`);
      title.append(titleContent);

      const author = elem("p", null, `Author: ${book.author}`);

      const pages = elem("p", null, `${book.pages} pages`)

      const read = elem("button", "btn read", book.read ? "Has read" : "Has not read");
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
          book.removeBookFromLibrary();
          card.remove();
      }
      
      card.append(title, author, pages, read, remove);
      document.querySelector(".lower").append(card);
  }

  form.addEventListener("submit", (e) => {
      e.preventDefault();

      const json = {
          title: form.title.value,
          author: form.author.value,
          pages: parseInt(form.pages.value),
          read: form.read.checked
      }

      addBookToLibrary(json.title, json.author, json.pages, json.read);
      form.reset();
      modal.classList.add("hidden")
  });
});