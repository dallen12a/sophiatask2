
// North Star Bakery - Interactive Features

// Product information stored in an array of objects
const products = [
    { name: "Fresh Sourdough Bread" },
    { name: "Chocolate Croissant" },
    { name: "Cinnamon Roll" }
];

// Load saved favorites from localStorage
function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem("bakeryFavorites")) || [];
    } catch (error) {
        return [];
    }
}

// Save favorites in the browser
function saveFavorites(favorites) {
    localStorage.setItem("bakeryFavorites", JSON.stringify(favorites));
}

// Display the saved favorites
function displayFavorites() {
    const favoritesList = document.getElementById("favorites-list");

    // The favorites feature only appears on the products page
    if (!favoritesList) return;

    const favorites = getFavorites();
    favoritesList.innerHTML = "";

    if (favorites.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No favorites saved yet.";
        favoritesList.appendChild(item);
        return;
    }

    favorites.forEach(function(productName) {
        const item = document.createElement("li");
        item.textContent = productName;
        favoritesList.appendChild(item);
    });
}

// Add or remove a product from favorites
function toggleFavorite(productName) {
    let favorites = getFavorites();

    if (favorites.includes(productName)) {
        favorites = favorites.filter(function(name) {
            return name !== productName;
        });
        showFavoriteMessage(productName + " was removed from favorites.");
    } else {
        favorites.push(productName);
        showFavoriteMessage(productName + " was added to favorites.");
    }

    saveFavorites(favorites);
    displayFavorites();
}

// Show a message when a favorite changes
function showFavoriteMessage(message) {
    const messageArea = document.getElementById("favorites-message");

    if (messageArea) {
        messageArea.textContent = message;
    }
}

// Connect the favorite buttons to the feature
document.querySelectorAll(".favorite-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const productName = button.dataset.product;
        toggleFavorite(productName);
    });
});

// Show saved favorites when the products page opens
displayFavorites();


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    // Display an error message near a field
    function showError(field, message) {
        const errorArea = document.getElementById(field.id + "-error");

        if (errorArea) {
            errorArea.textContent = message;
        }

        field.setAttribute("aria-invalid", "true");
    }

    // Clear an error message
    function clearError(field) {
        const errorArea = document.getElementById(field.id + "-error");

        if (errorArea) {
            errorArea.textContent = "";
        }

        field.removeAttribute("aria-invalid");
    }

    // Check the name and email fields
    function validateForm() {
        let isValid = true;

        clearError(nameInput);
        clearError(emailInput);

        if (nameInput.value.trim().length < 2) {
            showError(nameInput, "Please enter a name with at least 2 characters.");
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email address.");
            isValid = false;
        }

        return isValid;
    }

    // Validate the form when the visitor submits it
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const formMessage = document.getElementById("form-message");

        if (validateForm()) {
            formMessage.textContent =
                "Your information passed the form checks. This website demo does not send the form to the bakery.";
        } else {
            formMessage.textContent =
                "Please correct the highlighted fields and try again.";
        }
    });

    // Clear field errors as the visitor corrects them
    nameInput.addEventListener("input", function() {
        clearError(nameInput);
    });

    emailInput.addEventListener("input", function() {
        clearError(emailInput);
    });
}
