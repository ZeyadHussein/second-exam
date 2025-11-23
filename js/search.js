// Search By Name
document.getElementById("searchByName").addEventListener("input", function () {
  let term = this.value.trim();
  searchMealsByName(term);
});

// Search By First Letter
document
  .getElementById("searchByLetter")
  .addEventListener("input", function () {
    let letter = this.value.trim();
    if (letter.length > 1) return;
    searchMealsByLetter(letter);
  });


async function searchMealsByName(name) {
  if (name === "") {
    document.getElementById("searchResults").innerHTML = "";
    return;
  }

  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
  );
  let data = await res.json();

  displaySearchResults(data.meals);
}

// ====== Fetch by First Letter ======
async function searchMealsByLetter(letter) {
  if (letter === "") {
    document.getElementById("searchResults").innerHTML = "";
    return;
  }

  let res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
  );
  let data = await res.json();

  displaySearchResults(data.meals);
}

function displaySearchResults(meals) {
  let container = "";

  if (!meals) {
    document.getElementById("searchResults").innerHTML =
      "<h3 class='text-white text-center'>No meals found.</h3>";
    return;
  }

  meals.forEach((meal) => {
    container += `
        <div class="col-md-3 mb-4">
            <div class="food-item" onclick="goToMeal(${meal.idMeal})">
                <div class="img-box">
                    <img src="${meal.strMealThumb}" alt="">
                    <div class="meal-overlay">
                        <h3 class="meal-title">${meal.strMeal}</h3>
                    </div>
                </div>
            </div>
        </div>`;
  });

  document.getElementById("searchResults").innerHTML = container;
}

// Go to meal details page
function goToMeal(id) {
  window.location.href = `meal.html?id=${id}`;
}
