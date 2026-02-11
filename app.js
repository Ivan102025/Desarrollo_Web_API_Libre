const API = "https://www.themealdb.com/api/json/v1/1";

document.addEventListener("DOMContentLoaded", loadCategories);

async function loadCategories() {
  const res = await fetch(`${API}/categories.php`);
  const data = await res.json();

  const container = document.getElementById("categories");
  container.innerHTML = "";

  data.categories.forEach(cat => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${cat.strCategoryThumb}">
      <h4>${cat.strCategory}</h4>
    `;
    div.onclick = () => loadMealsByCategory(cat.strCategory);
    container.appendChild(div);
  });
}

async function loadMealsByCategory(category) {
  const res = await fetch(`${API}/filter.php?c=${category}`);
  const data = await res.json();

  const container = document.getElementById("meals");
  const section = document.getElementById("meals-section");

  document.getElementById("meals-title").textContent =
    `Comidas de ${category}`;

  container.innerHTML = "";

  data.meals.forEach(meal => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${meal.strMealThumb}">
      <h4>${meal.strMeal}</h4>
    `;
    div.onclick = () => loadMealDetail(meal.idMeal);
    container.appendChild(div);
  });

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

async function loadMealDetail(id) {
  const res = await fetch(`${API}/lookup.php?i=${id}`);
  const data = await res.json();
  const meal = data.meals[0];

  document.getElementById("detail-name").textContent = meal.strMeal;
  document.getElementById("detail-img").src = meal.strMealThumb;
  document.getElementById("detail-category").textContent = meal.strCategory;
  document.getElementById("detail-area").textContent = meal.strArea;
  document.getElementById("detail-instructions").textContent =
    meal.strInstructions;

  document.getElementById("modal").classList.remove("hidden");
}

function closeDetail() {
  document.getElementById("modal").classList.add("hidden");
}
