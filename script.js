// async function getMeal() {
//   const mealInput = document.querySelector("#mealInput").value.trim();
//   const mealbox = document.querySelector(".meal-box");

//   if (mealInput === "") {
//     alert("Please enter a meal name.");
//     return;
//   }

//   const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealInput}`;

//   const res = await fetch(url);
//   const data = await res.json();

//   if (!data.meals) {
//     mealbox.innerHTML = "<p>No meal found with that name.</p>";
//     return;
//   }

//   const meal = data.meals[0];

//   mealbox.innerHTML = `
//     <h2>Name: ${meal.strMeal}</h2>
//     <img src="${meal.strMealThumb}" width="350" height="350" />
//     <h4>Category: ${meal.strCategory}</h4>
//     <h4>Area of origin: ${meal.strArea}</h4>
//     <h4>Recipe Instructions:</h4>
//     <p>${meal.strInstructions}</p>
//     <a class="youtube-link" href="${meal.strYoutube}" target="_blank">Watch on YouTube</a>
//   `;
// }

//Another version to show all the search result not just the first one
async function getMeal() {
  const mealInput = document.querySelector("#mealInput").value.trim();
  const mealbox = document.querySelector(".meal-box");

  if (mealInput === "") {
    alert("Please enter a meal name.");
    return;
  }

  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealInput}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.meals) {
      mealbox.innerHTML = "<p>No meal found with that name.</p>";
      return;
    }

    // Clear previous results
    mealbox.innerHTML = "";

    // Loop through all meals returned
    data.meals.forEach(meal => {
      const mealDiv = document.createElement("div");
      mealDiv.className = "single-meal";

      mealDiv.innerHTML = `
        <h2>${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" width="350" height="350" />
        <h4>Category: ${meal.strCategory}</h4>
        <h4>Area: ${meal.strArea}</h4>
        <p><strong>Instructions:</strong> ${meal.strInstructions.slice(0, 300)}...</p>
        <a class="youtube-link" href="${meal.strYoutube}" target="_blank">Watch on YouTube</a>
      `;

      mealbox.appendChild(mealDiv);
    });

  } catch (err) {
    mealbox.innerHTML = `<p>Error: ${err.message}</p>`;
  }
}
