// ==========================================
// E-Cycle MMU - Flea Market Database/Backend Logic
// Uses localStorage as a prototype database
// ==========================================

const STORAGE_KEY = "ecycle_listings";

// Read all listings from localStorage
function getListings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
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

// Render listings into #listing-container using Frontend 2's card design
function renderListings() {
  const container = document.getElementById("listing-container");
  if (!container) return;

  const listings = getListings();

  if (listings.length === 0) {
    container.innerHTML = `<p class="empty-msg">No listings yet. Click "+ Create Listing" to add one!</p>`;
    return;
  }

  container.innerHTML = listings.map(item => {
    // Determine price text based on listing type
    let priceText = "";
    if (item.listingType === "sell") {
      priceText = `RM ${item.price}`;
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

    // Use placeholder image if no image URL is provided
    const imgSrc = item.imageUrl ? item.imageUrl : "images/placeholder.jpg";

    return `
      <article class="card" data-id="${item.id}">
        <img src="${imgSrc}" alt="${item.itemName}">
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

  renderListings(); // Initial render
});