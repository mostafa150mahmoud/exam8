//https://www.themealdb.com/api.php//

"use strict"
let row = document.getElementById("rowData");


async function searchByName() {
    let name = document.getElementById("SearchInput").value.trim();

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();
    displayMeals(data.meals);
}

async function searchByLetter() {
    let letter = document.getElementById("SearchInputLetter").value.trim();

    if (letter.length === 0) letter = "a";

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();

    displayMeals(data.meals);
}

function displayMeals(meals) {
    if (!meals) {
        row.innerHTML = '<h2 class="text-center text-white">No Meals Found</h2>';
        return;
    }

    let cartona = "";

    meals.slice(0, 20).forEach(meal => {
    cartona += `
<div class="col-md-3">
   <div class="meal" onclick="getMealDetails('${meal.idMeal}')">
        <img src="${meal.strMealThumb}" class="w-100 rounded" alt="">
        <div class="meal-layer">
            <h3>${meal.strMeal}</h3>
        </div>
    </div>
</div>`;
    });

    row.innerHTML = cartona;
}

async function getMealDetails(id) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();

    displayMealDetails(data.meals[0]);
}

function displayMealDetails(meal) {
    document.getElementById("rowData").style.display = "none";
    let detailsBox = document.getElementById("mealDetails");

    detailsBox.innerHTML = `
        <div class="col-md-4">
            <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="">
            <h2 class="text-white mt-3">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8 text-white">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>
            <p><strong>Area:</strong> ${meal.strArea}</p>
            <p><strong>Category:</strong> ${meal.strCategory}</p>
            <a href="${meal.strSource}" target="_blank" class="btn btn-success">Source</a>
            <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">YouTube</a>
        </div>
    `;

    detailsBox.style.display = "flex";
}




async function getDefaultMeals() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let data = await res.json();
    displayMeals(data.meals);
}

getDefaultMeals();


async function getCategories() {
    row.innerHTML = ""; 
    document.getElementById("mealDetails").style.display = "none"; 

    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data = await res.json();

    displayCategories(data.categories);
}

function displayCategories(categories) {
    let cartona = "";

    categories.forEach(category => {
        cartona += `
        <div class="col-md-3">
            <div class="meal" onclick="getMealsByCategory('${category.strCategory}')">
                <img src="${category.strCategoryThumb}" class="w-100 rounded" alt="">
                <div class="meal-layer">
                    <h3>${category.strCategory}</h3>
                </div>
            </div>
        </div>
        `;
    });

    row.innerHTML = cartona;
}

async function getMealsByCategory(cat) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
    let data = await res.json();

    displayMeals(data.meals.slice(0, 20));
}

async function getAreas() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await res.json();
    displayAreas(data.meals);
}


function displayAreas(areas) {
    let cartona = "";

    areas.forEach(area => {
        cartona += `
        <div class="col-md-3">
            <div class="meal text-center" onclick="getMealsByArea('${area.strArea}')">
                <i class="fa-solid fa-house-laptop fa-3x text-white"></i>
                <h3 class="text-white mt-2">${area.strArea}</h3>
            </div>
        </div>
        `;
    });

    row.innerHTML = cartona;
}

async function getMealsByArea(area) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();

    displayMeals(data.meals);
}

async function getIngredients() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await res.json();
    displayIngredients(data.meals.slice(0, 20)); // نعرض 20 بس
}

function displayIngredients(ingredients) {
    let cartona = "";

    ingredients.forEach(ingredient => {
        cartona += `
        <div class="col-md-3">
            <div class="meal text-center" onclick="getMealsByIngredient('${ingredient.strIngredient}')">
                <i class="fa-solid fa-drumstick-bite fa-3x text-white"></i>
                <h3 class="text-white mt-2">${ingredient.strIngredient}</h3>
                <p class="text-white-50">${ingredient.strDescription?.split(" ").slice(0, 15).join(" ") || ""}</p>
            </div>
        </div>`;
    });

    row.innerHTML = cartona;
}


async function getMealsByIngredient(ingredient) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
    let data = await res.json();
    displayMeals(data.meals);
}


let userName = document.getElementById("UserName");
let userEmail = document.getElementById("UserEmail");
let userPhone = document.getElementById("UserPhone");
let userAge = document.getElementById("UserAge");
let userPass = document.getElementById("UserPass");
let userRePass = document.getElementById("UserRePass");
let submitBtn = document.getElementById("SiginBtn");

let patterns = {
    UserName: /^[A-Za-z ]{3,15}$/,
    UserEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    UserPhone: /^01[0-25][0-9]{8}$/,
    UserAge: /^(1[0-1][0-9]|[1-9][0-9])$/,
    UserPass: /^[A-Za-z]{8,}$/
};

function validateForm(element) {
    if (element.id === "UserRePass") {
        checkRePass();
    } else {
        if (patterns[element.id].test(element.value)) {
            validState(element);
        } else {
            invalidState(element);
        }
    }
    checkAllInputs();
}

function checkRePass() {
    if (userRePass.value === userPass.value && userPass.classList.contains("is-valid")) {
        validState(userRePass);
    } else {
        invalidState(userRePass);
    }
}

function validState(el) {
    el.classList.add("is-valid");
    el.classList.remove("is-invalid");
    el.nextElementSibling.classList.add("d-none");
}

function invalidState(el) {
    el.classList.add("is-invalid");
    el.classList.remove("is-valid");
    el.nextElementSibling.classList.remove("d-none");
}

function checkAllInputs() {
    if (
        userName.classList.contains("is-valid") &&
        userEmail.classList.contains("is-valid") &&
        userPhone.classList.contains("is-valid") &&
        userAge.classList.contains("is-valid") &&
        userPass.classList.contains("is-valid") &&
        userRePass.classList.contains("is-valid")
    ) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}


[userName, userEmail, userPhone, userAge, userPass, userRePass].forEach(el => {
    el.addEventListener("input", () => validateForm(el));
});

document.querySelector(".toggle-pass").addEventListener("click", () => {
    togglePassword(userPass);
});
document.querySelector(".toggle-repass").addEventListener("click", () => {
    togglePassword(userRePass);
});

function togglePassword(el) {
    el.type = el.type === "password" ? "text" : "password";
}

let isOpen = false;

document.getElementById("toggleMenu").addEventListener("click", function() {
    const menu = document.getElementById("sideMenu");

    if (!isOpen) {
        menu.classList.add("open");
        isOpen = true;
    } else {
        menu.classList.remove("open");
        isOpen = false;
    }
});

function showSection(sectionId) {
    document.getElementById("searchInputs").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById("mealDetails").style.display = "none";
    row.style.display = "flex";

    document.getElementById(sectionId).style.display = "block";
}


document.getElementById("searchBtn").addEventListener("click", function () {
    showSection("searchInputs");
});

document.getElementById("categoriesBtn").addEventListener("click", function () {
    showSection("rowData");
    getCategories();
});

document.getElementById("areaBtn").addEventListener("click", function () {
    showSection("rowData");
    getAreas();
});

document.getElementById("ingredientsBtn").addEventListener("click", function () {
    showSection("rowData");
    getIngredients();
});

document.getElementById("contactBtn").addEventListener("click", function () {
    showSection("contact");
});


window.onload = function () {
    getDefaultMeals();
};


