const mealContainer = document.getElementById("mealDetails");

const params = new URLSearchParams(window.location.search);
const mealId = params.get("id");

// Load details
async function loadMealDetails() {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    const data = await res.json();

    if (!data.meals) return;

    const meal = data.meals[0];

    let ingredientsHtml = "";
    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== "") {
            ingredientsHtml += `<span class="badge bg-info fs-6 m-1">${measure} ${ingredient}</span>`;
        }
    }

    let tagsHtml = "";
    if (meal.strTags) {
        let tags = meal.strTags.split(",");
        tags.forEach(tag => {
            tagsHtml += `<span class="badge bg-secondary m-1">${tag}</span>`;
        });
    }

    mealContainer.innerHTML = `
      <div class="col-md-4">
        <img src="${meal.strMealThumb}" class="w-100 rounded" alt="${meal.strMeal}">
        <h2 class="mt-3">${meal.strMeal}</h2>
      </div>

      <div class="col-md-8">

        <h3>Instructions</h3>
        <p class="mb-4">${meal.strInstructions}</p>

        <h4>Area: <span class="text-info">${meal.strArea}</span></h4>
        <h4>Category: <span class="text-warning">${meal.strCategory}</span></h4>

        <h3 class="mt-4">Recipes:</h3>
        <div class="d-flex flex-wrap">${ingredientsHtml}</div>

        <h3 class="mt-4">Tags:</h3>
        <div>${tagsHtml || "No tags available"}</div>

        <div class="mt-4">
          ${
            meal.strSource
              ? `<a class="btn btn-success me-2" href="${meal.strSource}" target="_blank">Source</a>`
              : ""
          }
          ${
            meal.strYoutube
              ? `<a class="btn btn-danger" href="${meal.strYoutube}" target="_blank">YouTube</a>`
              : ""
          }
        </div>
      </div>
    `;
}

loadMealDetails();
