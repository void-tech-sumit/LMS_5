const loadBtn = document.getElementById("loadRestaurantsBtn");
const statusMessage = document.getElementById("statusMessage");
const restaurantList = document.getElementById("restaurantList");

// Yeh wahi data hai jo restaurants.json mein tha. 
// Humne isko yahan daal diya hai taaki server ki zarurat na pade.
const restaurants = [
  { "name": "Spice Garden", "category": "South Indian", "location": "Vijayawada" },
  { "name": "Food Palace", "category": "North Indian", "location": "Hyderabad" },
  { "name": "Pizza Corner", "category": "Fast Food", "location": "Coimbatore" },
  { "name": "Tasty Bites", "category": "Chinese", "location": "Chennai" },
  { "name": "Green Leaf", "category": "Vegetarian", "location": "Madurai" }
];

function loadRestaurants() {
    statusMessage.textContent = "Loading restaurants...";
    restaurantList.innerHTML = "";

    try {
        // Data check karna
        if (!Array.isArray(restaurants) || restaurants.length === 0) {
            statusMessage.textContent = "No restaurants available.";
            return;
        }

        statusMessage.textContent = `Showing ${restaurants.length} available restaurants:`;

        // Cards banana
        restaurants.forEach((restaurant) => {
            const card = document.createElement("article");
            card.className = "restaurant-card";
            
            const nameEl = document.createElement("h3");
            nameEl.textContent = restaurant.name;
            
            const categoryEl = document.createElement("p");
            categoryEl.innerHTML = `<strong>Category:</strong> ${restaurant.category}`;
            
            const locationEl = document.createElement("p");
            locationEl.innerHTML = `<strong>Location:</strong> ${restaurant.location}`;
            
            card.append(nameEl, categoryEl, locationEl);
            restaurantList.appendChild(card);
        });
    } catch (error) {
        console.error("Error loading restaurants:", error);
        statusMessage.textContent = `Unable to load restaurants: ${error.message}`;
    }
}

loadBtn.addEventListener("click", loadRestaurants);