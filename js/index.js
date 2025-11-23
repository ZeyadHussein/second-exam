const container = document.getElementById("mealContainer");

// Sidebar 
const menu = document.getElementById("sideMenu");
const toggle = document.querySelector(".menu-toggle-inner");
const externalColumn = document.querySelector(".external-column");

const overlay = document.createElement("div");
overlay.className = "menu-overlay";
document.body.appendChild(overlay);

toggle.addEventListener("click", () => {
  menu.classList.toggle("open");
  externalColumn.classList.toggle("shifted");

  const icon = toggle.querySelector("i");
  if (menu.classList.contains("open")) {
    icon.classList.replace("fa-bars", "fa-x");
  } else {
    icon.classList.replace("fa-x", "fa-bars");
  }
});

overlay.addEventListener("click", () => {
  menu.classList.remove("open");
  externalColumn.classList.remove("shifted");
  toggle.querySelector("i").classList.add("fa-bars");
  toggle.querySelector("i").classList.remove("fa-x");
});


function openMealDetails(id) {
  window.location.href = `./pages/meal.html?id=${id}`;
}

// Home Meals
async function getRandomMeal() {
  try {
    const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    const data = await response.json();
    return data.meals[0];
  } catch (error) {
    return {
      strMeal: "Meal",
      strMealThumb: "https://via.placeholder.com/300x250/333/fff?text=Meal+Image",
    };
  }
}

async function loadMeals() {
  if (!container) return;

  container.innerHTML = "";

  for (let i = 0; i < 25; i++) {
    const meal = await getRandomMeal();

    const card = document.createElement("div");
    card.classList.add("col-12", "col-md-6", "col-lg-3");

    card.innerHTML = `
      <div class="food-item" onclick="openMealDetails(${meal.idMeal})" style="cursor:pointer;">
        <div class="img-box">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <div class="overlay">
            <span class="food-name">${meal.strMeal}</span>
          </div>
        </div>
      </div>`;
    container.appendChild(card);
  }
}

loadMeals();
