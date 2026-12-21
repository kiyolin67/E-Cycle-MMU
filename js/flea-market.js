// ==========================================
// E-Cycle MMU - Flea Market Listing Storage
// Backend/Data logic using localStorage
// ==========================================

const STORAGE_KEY = "ecycle_listings";

// Get all listings
function getListings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Save listings
function saveListings(listings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

// Add listing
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

// Update listing status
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

// Update entire listing (optional)
function updateListing(id, updatedData) {
  const listings = getListings().map(item => {
    if (item.id === id) {
      return { ...item, ...updatedData };
    }
    return item;
  });
  saveListings(listings);
  renderListings();
}

// Delete listing
function deleteListing(id) {
  const listings = getListings().filter(item => item.id !== id);
  saveListings(listings);
  renderListings();
}

// Render listings on the page
function renderListings() {
  const container = document.getElementById("listing-container");
  if (!container) return;

  const listings = getListings();

  if (listings.length === 0) {
    container.innerHTML = "<p>No listings yet. Add the first item!</p>";
    return;
  }

  container.innerHTML = listings.map(item => `
    <article class="listing-card" data-id="${item.id}">
      ${item.imageUrl ? `<img src="${item.imageUrl}" alt="${item.itemName}" class="listing-img">` : ""}
      <h3>${item.itemName}</h3>
      <p>${item.description}</p>
      <p><strong>Category:</strong> ${item.category}</p>
      <p><strong>Condition:</strong> ${item.condition}</p>
      <p><strong>Type:</strong> ${item.listingType}</p>
      ${item.listingType === "sell" ? `<p><strong>Price:</strong> RM ${item.price}</p>` : ""}
      <p><strong>Status:</strong> ${item.status}</p>

      <div class="listing-actions">
        <select onchange="updateListingStatus('${item.id}', this.value)">
          <option value="available" ${item.status === "available" ? "selected" : ""}>Available</option>
          <option value="exchanged" ${item.status === "exchanged" ? "selected" : ""}>Exchanged</option>
          <option value="sold" ${item.status === "sold" ? "selected" : ""}>Sold</option>
          <option value="given away" ${item.status === "given away" ? "selected" : ""}>Given Away</option>
        </select>
        <button onclick="deleteListing('${item.id}')">Delete</button>
      </div>
    </article>
  `).join("");
}

// Handle form submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("listing-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      addListing({
        itemName: document.getElementById("item-name").value.trim(),
        description: document.getElementById("item-desc").value.trim(),
        category: document.getElementById("item-category").value,
        price: document.getElementById("item-price").value,
        condition: document.getElementById("item-condition").value,
        listingType: document.getElementById("item-type").value,
        imageUrl: document.getElementById("item-image").value.trim()
      });
      form.reset();
    });
  }
  renderListings();
});