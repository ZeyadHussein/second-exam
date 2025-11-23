const ingredientsList = document.getElementById("ingredientsList");
const mealsList = document.getElementById("mealsList");

// Load the ingredients
async function loadIngredients() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
  );
  const data = await res.json();

  const first25 = data.meals.slice(0, 20);  //   Using for show first 20 only like the main website that show 

  ingredientsList.innerHTML = "";
  if (mealsList) mealsList.innerHTML = "";

  first25.forEach((ing) => {
    ingredientsList.innerHTML += `
            <div class="col-md-3 text-white text-center">
                <div class="ingredient-box p-4" 
                     style="cursor:pointer"
                     onclick="loadMealsByIngredient('${ing.strIngredient}')">

                    <i class="fa-solid fa-drumstick-bite fa-3x"></i>

                    <h3 class="mt-3">${ing.strIngredient}</h3>

                    <p class="mt-2 small">
                        ${
                          ing.strDescription
                            ? ing.strDescription
                                .split(" ")
                                .slice(0, 20)
                                .join(" ") + "..."
                            : "No description available."
                        }
                    </p>

                </div>
            </div>
        `;
  });
}

// Load meals belonging to the each when i click ingredient
async function loadMealsByIngredient(ingredient) {
  ingredientsList.innerHTML = ""; 
  mealsList.innerHTML = `<h2 class="text-center py-5">Loading meals for ${ingredient}...</h2>`;

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
  );

  const data = await res.json();

  mealsList.innerHTML = "";

  data.meals.forEach((meal) => {
    mealsList.innerHTML += `
            <div class="col-md-3">
                <div class="food-item" style="cursor:pointer"
                     onclick="goToMeal(${meal.idMeal})">

                    <div class="img-box">
                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <div class="overlay">
                            <h3 class="food-name">${meal.strMeal}</h3>
                        </div>
                    </div>

                </div>
            </div>
        `;
  });
}

// go to meal deatils page
function goToMeal(id) {
  window.location.href = `meal.html?id=${id}`;
}

loadIngredients();
