let editIndex = null;

document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const ingredient = document.getElementById("ingredient").value.trim();
    const image = document.getElementById("image").value.trim();
    const type = document.getElementById("type").value.trim();

    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];

    if (editIndex === null) {
        recipes.push({ name, ingredient, image, type });
    } else {
        recipes[editIndex] = { name, ingredient, image, type };
        editIndex = null;
        document.getElementById("add").innerText = "Add Recipe";
    }

    localStorage.setItem("recipes", JSON.stringify(recipes));

    document.getElementById("form").reset();
    displayRecipes();
});

 function displayRecipes(list = null) {
    const recipes = list || JSON.parse(localStorage.getItem("recipes")) || [];
    const container = document.getElementById("container");

    container.innerHTML = "";

    recipes.forEach((recipe, index) => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
                    <img src="${recipe.image}" alt="${recipe.name}">
                    <h3>${recipe.name}</h3>
                    <p><strong>Ingredients:</strong> ${recipe.ingredient}</p>
                    <p><strong>Type:</strong> ${recipe.type}</p>
                `;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => editrecipe(index);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleterecipe(index);

        card.appendChild(editBtn);
        card.appendChild(deleteBtn);

        container.appendChild(card);
    });
}

 function editrecipe(index) {
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    const recipe = recipes[index];

    document.getElementById("name").value = recipe.name;
    document.getElementById("ingredient").value = recipe.ingredient;
    document.getElementById("image").value = recipe.image;
    document.getElementById("type").value = recipe.type;

    editIndex = index;
    document.getElementById("add").innerText = "Update Recipe";
}

 function deleterecipe(index) {
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];
    recipes.splice(index, 1);

    localStorage.setItem("recipes", JSON.stringify(recipes));
    displayRecipes();
}

 document.getElementById("searchBox").addEventListener("input", function () {
    let value = this.value.toLowerCase();
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];

    let filtered = recipes.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    displayRecipes(filtered);
});

 document.getElementById("sort").addEventListener("change", function () {
    let value = this.value;
    const recipes = JSON.parse(localStorage.getItem("recipes")) || [];

    let sortedArr = [...recipes];

    if (value === "az") {
        sortedArr.sort((a, b) => a.name.localeCompare(b.name));
    }
    else if (value === "za") {
        sortedArr.sort((a, b) => b.name.localeCompare(a.name));
    }
    else if (value === "veg") {
        sortedArr = recipes.filter(r => r.type === "Veg");
    }
    else if (value === "nonveg") {
        sortedArr = recipes.filter(r => r.type === "Non-Veg");
    }

    displayRecipes(sortedArr);
});

displayRecipes();