const categoriesContainer = document.getElementById("categoriesContainer");

async function loadCategories() {
  if (!categoriesContainer) return;
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php"
  );
  const data = await res.json();
  displayCategories(data.categories);
}

function displayCategories(categories) {
  let html = "";

  categories.forEach((cat) => {
    html += `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="food-item category-item" data-category="${cat.strCategory}">
          <div class="img-box">
            <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
            <div class="overlay">
              <div class="text-center">
                <span class="food-name">${cat.strCategory}</span>
                <p class="food-desc mt-2 px-3">
                  ${cat.strCategoryDescription
                    .split(" ")
                    .slice(0, 15)
                    .join(" ")}...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  });

  categoriesContainer.innerHTML = html;
  document.querySelectorAll(".category-item").forEach((item) => {
    item.addEventListener("click", function () {
      loadMealsByCategory(this.dataset.category);
    });
  });
}

async function loadMealsByCategory(categoryName) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );
  const data = await res.json();
  showMeals(data.meals);
}

function showMeals(meals) {
  let html = "";

  meals.forEach((meal) => {
    html += `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="food-item" data-meal-id="${meal.idMeal}">
          <div class="img-box">
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="overlay">
              <span class="food-name">${meal.strMeal}</span>
            </div>
          </div>
        </div>
      </div>`;
  });

  categoriesContainer.innerHTML = html;
  document.querySelectorAll(".food-item").forEach((item) => {
    item.addEventListener("click", function () {
      const mealId = this.dataset.mealId;
      goToMealPage(mealId);
    });
  });
}
function goToCategoryPage(categoryName) {
  window.location.href = `/pages/categories.html?c=${encodeURIComponent(
    categoryName
  )}`;
}

// i am using encodeURIComponent function to redirect to meal.html with meal ID due to my why dont need to work
function goToMealPage(mealId) {
  window.location.href = `../pages/meal.html?id=${encodeURIComponent(mealId)}`;
}

loadCategories();
