const getBookmarks = () => {
  try {
    const savedFromStorage = localStorage.getItem('bookmarks');

    if (!savedFromStorage) {
      return [];
    } 

    const parsedArray = JSON.parse(savedFromStorage);
    
    if (Array.isArray(parsedArray)) {
      const hasValidObjects = parsedArray.every(
        (item) => item && typeof item === 'object' && 'name' in item && 'category' in item && 'url' in item
      );

      if (hasValidObjects) {
        return parsedArray;
      }
    }
    
    return [];
  } catch (error) {
    return [];
  }
};

function displayOrCloseForm () {
  const mainSection = document.getElementById("main-section");
  const formSection = document.getElementById("form-section");

  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
}

const addBookmarkBtn = document.getElementById("add-bookmark-button");
const categoryDropdown = document.getElementById("category-dropdown");
const categoryName = document.querySelector(".category-name");

addBookmarkBtn.addEventListener("click", () => {
    categoryName.innerText = categoryDropdown.value;
    displayOrCloseForm();
});

const closeFormButton = document.getElementById("close-form-button");

closeFormButton.addEventListener("click", () => {
  displayOrCloseForm();
});

const addBookmarkButtonForm = document.getElementById("add-bookmark-button-form");
const nameInput = document.getElementById("name");
const urlInput = document.getElementById("url");

addBookmarkButtonForm.addEventListener("click", (e) => {
  e.preventDefault();

  const currBookmark = getBookmarks();

  const newBookmark = {
    name: nameInput.value,
    category: categoryDropdown.value,
    url: urlInput.value 
  }

  currBookmark.push(newBookmark);

  localStorage.setItem("bookmarks", JSON.stringify(currBookmark));

  nameInput.value = "";
  urlInput.value = "";

  displayOrCloseForm();
})

const mainSection = document.getElementById("main-section");
const bookmarkListSection = document.getElementById("bookmark-list-section");

function displayOrHideCategory() {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
}

const viewCategoryButton = document.getElementById("view-category-button");
const categoryList = document.getElementById("category-list");

viewCategoryButton.addEventListener("click", () => {
  const currentBookmarks = getBookmarks();
  const selectedCategory = categoryDropdown.value;

  const filteredBookmarks = currentBookmarks.filter(
    (bookmark) => bookmark.category === selectedCategory
  );

  if (filteredBookmarks.length === 0) {
    categoryList.innerHTML = `<p>No Bookmarks Found</p>`;
  }
  else {
    categoryList.innerHTML = filteredBookmarks.map((bookmark) => {
      return `<input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmark-radio" />
        <label for="${bookmark.name}">
          <a href="${bookmark.url}" target="_blank">${bookmark.name}</a>
        </label>
      `;
    }).join("");
  }

  displayOrHideCategory();
});

const closeListButton = document.getElementById("close-list-button");

closeListButton.addEventListener("click", () => {
  displayOrHideCategory()
});

const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

deleteBookmarkButton.addEventListener("click", () => {
  const selectedRadio = categoryList.querySelector("input[name='bookmark-radio']:checked");

  if (!selectedRadio) {
    return; 
  }

  const bookmarkNameToDelete = selectedRadio.value;
  const currentCategory = categoryDropdown.value;
  const currentBookmarks = getBookmarks();

  const updatedBookmarks = currentBookmarks.filter((bookmark) => {
    return !(bookmark.name === bookmarkNameToDelete && bookmark.category === currentCategory);
  });

  localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

  const remainingCategoryBookmarks = updatedBookmarks.filter(
    (bookmark) => bookmark.category === currentCategory
  );

  if (remainingCategoryBookmarks.length === 0) {
    categoryList.innerHTML = `<p>No Bookmarks Found</p>`;
  } else {
    categoryList.innerHTML = remainingCategoryBookmarks.map((bookmark) => {
      return `
        <div>
          <input type="radio" id="${bookmark.name}" value="${bookmark.name}" name="bookmark-radio" />
          <label for="${bookmark.name}">
            <a href="${bookmark.url}" target="_blank">${bookmark.name}</a>
          </label>
        </div>
      `;
    }).join("");
  }
});