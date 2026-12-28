// ==========================================
// E-Cycle MMU - Flea Market Database/Backend Logic
// Uses localStorage as a prototype database
// ==========================================

const STORAGE_KEY = "ecycle_listings";

// Default seed data when database is empty
const DEFAULT_LISTINGS = [
  {
    id: "seed-1",
    itemName: "Casio fx-570EX Calculator",
    description: "Working perfectly, barely used during foundation semester.",
    category: "Electronics",
    price: "45",
    condition: "Like New",
    listingType: "sell",
    imageUrl: "images/casio-calculator.jpg",
    status: "available",
    createdAt: new Date().toISOString()
  },
  {
    id: "seed-2",
    itemName: "USB LED Study Lamp",
    description: "Adjustable brightness. Giving away to any MMU student.",
    category: "Electronics",
    price: "",
    condition: "New",
    listingType: "giveaway",
    imageUrl: "images/study-lamp.jpg",
    status: "available",
    createdAt: new Date().toISOString()
  }
];

// Search and filter state
let searchTerm = "";
let filterCategory = "all";
let filterType = "all";

// Read all listings from localStorage
function getListings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    return JSON.parse(raw);
  }
  // Seed default data if database is empty
  saveListings(DEFAULT_LISTINGS);
  return DEFAULT_LISTINGS;
}

// Save listings array back to localStorage
function saveListings(listings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

// Create a new listing
function addListing(data) {
  const listings = getListings();
  const newListing = {
    id: Date.now().toString(),
    itemName: data.itemName,
    description: data.description,
    category: data.category,
    price: data.price,
    condition: data.condition,
    listingType: data.listingType,
    imageUrl: data.imageUrl || "",
    status: "available", // available | exchanged | sold | given away
    createdAt: new Date().toISOString()
  };
  listings.push(newListing);
  saveListings(listings);
  renderListings();
}

// Update the status of an existing listing
function updateListingStatus(id, newStatus) {
  const listings = getListings().map(item => {
    if (item.id === id) {
      return { ...item, status: newStatus };
    }
    return item;
  });
  saveListings(listings);
  renderListings();
}

// Delete a listing by id
function deleteListing(id) {
  const listings = getListings().filter(item => item.id !== id);
  saveListings(listings);
  renderListings();
}

// Return listings after applying current search/filter conditions
function getFilteredListings() {
  const listings = getListings();
  const term = searchTerm.toLowerCase().trim();

  return listings.filter(item => {
    // Keyword search on itemName and description
    const matchesSearch =
      !term ||
      item.itemName.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term);

    // Category filter
    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;

    // Type filter
    const matchesType =
      filterType === "all" || item.listingType === filterType;

    return matchesSearch && matchesCategory && matchesType;
  });
}

// Render listings into #listing-container using Frontend 2's card design
function renderListings() {
  const container = document.getElementById("listing-container");
  if (!container) return;

  const listings = getFilteredListings();

  if (listings.length === 0) {
    const hasAny = getListings().length > 0;
    container.innerHTML = hasAny
      ? `<p class="empty-msg">No matching listings found.</p>`
      : `<p class="empty-msg">No listings yet. Click "+ Create Listing" to add one!</p>`;
    return;
  }

  container.innerHTML = listings.map(item => {
    // Determine price text based on listing type
    let priceText = "";
    if (item.listingType === "sell") {
      priceText = `RM ${item.price || 0}`;
    } else if (item.listingType === "exchange") {
      priceText = "Exchange";
    } else {
      priceText = "Free";
    }

    // Determine type label
    const typeLabel =
      item.listingType === "sell" ? "Sell" :
      item.listingType === "exchange" ? "Exchange" : "Give Away";

    // Format status text (capitalize first letter)
    const statusText = item.status.charAt(0).toUpperCase() + item.status.slice(1);

    // Format status class (replace spaces with hyphens)
    const statusClass = item.status.replace(/\s+/g, "-");

    // Only render img tag when imageUrl is provided
    const imgHtml = item.imageUrl
      ? `<img src="${item.imageUrl}" alt="${item.itemName}">`
      : "";

    return `
      <article class="card" data-id="${item.id}">
        ${imgHtml}
        <div class="card-body">
          <div class="badges">
            <span class="badge status-${statusClass}">${statusText}</span>
            <span class="badge type-tag">${typeLabel}</span>
          </div>
          <h3>${item.itemName}</h3>
          <p class="card-price">${priceText}</p>
          <p class="card-desc">${item.description}</p>
          <div class="card-meta">Condition: ${item.condition} &middot; ${item.category}</div>
          <div class="card-actions">
            <select onchange="updateListingStatus('${item.id}', this.value)" aria-label="Update status">
              <option value="available" ${item.status === "available" ? "selected" : ""}>Available</option>
              <option value="exchanged" ${item.status === "exchanged" ? "selected" : ""}>Exchanged</option>
              <option value="sold" ${item.status === "sold" ? "selected" : ""}>Sold</option>
              <option value="given away" ${item.status === "given away" ? "selected" : ""}>Given Away</option>
            </select>
            <button type="button" class="btn-outline" onclick="deleteListing('${item.id}')">Delete</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Initialize event listeners when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("listing-form");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Prevent page refresh

      addListing({
        itemName: document.getElementById("item-name").value.trim(),
        description: document.getElementById("item-desc").value.trim(),
        category: document.getElementById("item-category").value,
        price: document.getElementById("item-price").value,
        condition: document.getElementById("item-condition").value,
        listingType: document.getElementById("item-type").value,
        imageUrl: document.getElementById("item-image").value.trim()
      });

      form.reset(); // Clear form after submit
    });
  }

  // Search input listener
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value;
      renderListings();
    });
  }

  // Category filter listener
  const categoryFilter = document.getElementById("filter-category");
  if (categoryFilter) {
    categoryFilter.addEventListener("change", () => {
      filterCategory = categoryFilter.value;
      renderListings();
    });
  }

  // Type filter listener
  const typeFilter = document.getElementById("filter-type");
  if (typeFilter) {
    typeFilter.addEventListener("change", () => {
      filterType = typeFilter.value;
      renderListings();
    });
  }

  renderListings(); // Initial render
});