  const books = document.querySelectorAll(".book");
  const searchInput = document.getElementById("searchTitle");

  let selectedAuthor = "";
  let selectedGenre = "";

  function filterBooks() {
    const searchValue = searchInput.value.toLowerCase();

    books.forEach(book => {
      const author = book.getAttribute("data-author");
      const genre = book.getAttribute("data-genre");
      const title = book.getAttribute("data-title");

      const matchesAuthor = selectedAuthor === "" || author.includes(selectedAuthor);
      const matchesGenre = selectedGenre === "" || genre.includes(selectedGenre);
      const matchesTitle = title.includes(searchValue);

      if (matchesAuthor && matchesGenre && matchesTitle) {
        book.style.display = "block";
      } else {
        book.style.display = "none";
      }
    });
  }

  document.querySelectorAll("#filterAuthor a").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      selectedAuthor = item.getAttribute("data-author");
      filterBooks();
    });
  });

  document.querySelectorAll("#filterGenre a").forEach(item => {
    item.addEventListener("click", e => {
      e.preventDefault();
      selectedGenre = item.getAttribute("data-genre");
      filterBooks();
    });
  });

  searchInput.addEventListener("keyup", filterBooks);
