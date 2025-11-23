const areaList = document.getElementById("areaList");
const mealsList = document.getElementById("mealsList");

// Load Areas
async function loadAreas() {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
  );
  const data = await res.json();

  areaList.innerHTML = "";

  data.meals.forEach((area) => {
    areaList.innerHTML += `
      <div class="col-md-3 text-center">
        <div class="food-item p-4 text-white" style="cursor:pointer"
             onclick="loadMeals('${area.strArea}')">
          <i class="fa-solid fa-location-dot fa-3x"></i>
          <h3 class="mt-3">${area.strArea}</h3>
        </div>
      </div>
    `;
  });
}

// show the  Meals of each Area
async function loadMeals(areaName) {
  mealsList.innerHTML = `<h2 class="text-center py-5">Loading ${areaName} Meals...</h2>`;

  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
  );
  const data = await res.json();

  areaList.innerHTML = "";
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

loadAreas();
