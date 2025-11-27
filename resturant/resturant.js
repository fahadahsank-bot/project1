// Open Menu
function openMenu(id) {
    window.location.href = "menu.html?restaurant=" + id;
}

// Favourite Toggle
function toggleFav(event) {
    event.stopPropagation();
    event.target.classList.toggle("active");
}

// Search + Category Filter
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const cards = document.querySelectorAll(".restaurant-card");

function filterRestaurants() {
    let search = searchInput.value.toLowerCase();
    let category = categoryFilter.value;

    cards.forEach(card => {
        let title = card.querySelector("h3").innerText.toLowerCase();
        let cardCategory = card.dataset.category;

        if ((category === "all" || category === cardCategory) &&
            title.includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchInput.addEventListener("keyup", filterRestaurants);
categoryFilter.addEventListener("change", filterRestaurants);
