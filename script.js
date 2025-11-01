// Sample product data for the table
let products = [
  // Electronics - All price ranges
  { id: 1, name: "Phone Charger", category: "Electronics", price: 500 },
  { id: 2, name: "Bluetooth Speaker", category: "Electronics", price: 3500 },
  { id: 3, name: "Tablet", category: "Electronics", price: 25000 },
  { id: 4, name: "Laptop", category: "Electronics", price: 65000 },
  
  // Clothing - All price ranges
  { id: 5, name: "Socks", category: "Clothing", price: 200 },
  { id: 6, name: "T-Shirt", category: "Clothing", price: 1200 },
  { id: 7, name: "Jeans", category: "Clothing", price: 4500 },
  { id: 8, name: "Winter Jacket", category: "Clothing", price: 15000 },
  
  // Books - All price ranges
  { id: 9, name: "Notebook", category: "Books", price: 150 },
  { id: 10, name: "Novel", category: "Books", price: 800 },
  { id: 11, name: "Programming Guide", category: "Books", price: 2200 },
  { id: 12, name: "Encyclopedia Set", category: "Books", price: 12000 },
  
  // Home - All price ranges
  { id: 13, name: "Candle", category: "Home", price: 300 },
  { id: 14, name: "Picture Frame", category: "Home", price: 1500 },
  { id: 15, name: "Coffee Maker", category: "Home", price: 8500 },
  { id: 16, name: "Refrigerator", category: "Home", price: 45000 },
  
  // Sports - All price ranges
  { id: 17, name: "Ping Pong Ball", category: "Sports", price: 100 },
  { id: 18, name: "Badminton Racket", category: "Sports", price: 2500 },
  { id: 19, name: "Cricket Kit", category: "Sports", price: 8000 },
  { id: 20, name: "Treadmill", category: "Sports", price: 55000 }
];

let nextId = 21;

// Get HTML elements
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");
const clearBtn = document.getElementById("clearBtn");
const totalCount = document.getElementById("totalCount");
const filteredCount = document.getElementById("filteredCount");
const totalValue = document.getElementById("totalValue");
const avgPrice = document.getElementById("avgPrice");
const noResults = document.getElementById("noResults");
const addBtn = document.getElementById("addBtn");
const exportBtn = document.getElementById("exportBtn");
const addModal = document.getElementById("addModal");
const addForm = document.getElementById("addForm");

let currentData = [...products];
let sortColumn = ''
let sortDirection = 'asc';

// Function to render the table
function renderTable(data) {
  if (data.length === 0) {
    tableBody.innerHTML = "";
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";
  tableBody.innerHTML = "";
  
  data.forEach((item, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${item.name}</strong></td>
      <td>${getCategoryIcon(item.category)} ${item.category}</td>
      <td class="price">PKR ${item.price.toLocaleString()}</td>
      <td>
        <button class="action-btn edit-btn" onclick="editItem(${index})">✏️ Edit</button>
        <button class="action-btn delete-btn" onclick="deleteItem(${index})">🗑️ Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Function to get icon for category
function getCategoryIcon(category) {
  if (category === 'Electronics') return '📱';
  if (category === 'Clothing') return '👕';
  if (category === 'Books') return '📚';
  if (category === 'Home') return '🏠';
  if (category === 'Sports') return '⚽';
  return '📦';
}

// Function to filter data
function filterData() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const priceRange = priceFilter.value;

  let filtered = products.filter(item => {
    // Search filter
    const matchesSearch = !searchTerm || 
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm);

    // Category filter
    const matchesCategory = category === "all" || item.category === category;

    // Price filter
    let matchesPrice = true;
    if (priceRange !== "all") {
      if (priceRange === "0-1000") {
        matchesPrice = item.price <= 1000;
      } else if (priceRange === "1000-10000") {
        matchesPrice = item.price > 1000 && item.price <= 10000;
      } else if (priceRange === "10000-50000") {
        matchesPrice = item.price > 10000 && item.price <= 50000;
      } else if (priceRange === "50000+") {
        matchesPrice = item.price > 50000;
      }
    }

    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Apply sorting
  if (sortColumn) {
    filtered.sort((a, b) => {
      let aVal = a[sortColumn];
      let bVal = b[sortColumn];
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });
  }

  currentData = filtered;
  renderTable(filtered);
  updateStats(filtered);
}

// Update statistics
function updateStats(data) {
  totalCount.textContent = products.length;
  filteredCount.textContent = data.length;
  
  const total = data.reduce((sum, item) => sum + item.price, 0);
  totalValue.textContent = `PKR ${total.toLocaleString()}`;
  
  const average = data.length > 0 ? Math.round(total / data.length) : 0;
  avgPrice.textContent = `PKR ${average.toLocaleString()}`;
}

// Sort table function
function sortTable(column) {
  if (sortColumn === column) {
    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    sortColumn = column;
    sortDirection = 'asc';
  }
  
  // Update sort indicators
  document.querySelectorAll('.sort-icon').forEach(icon => {
    icon.textContent = '↕️';
  });
  
  const currentHeader = event.target.querySelector('.sort-icon');
  if (currentHeader) {
    currentHeader.textContent = sortDirection === 'asc' ? '↑' : '↓';
  }
  
  filterData();
}

// Clear all filters
function clearFilters() {
  searchInput.value = '';
  categoryFilter.value = 'all';
  priceFilter.value = 'all';
  sortColumn = '';
  sortDirection = 'asc';
  
  // Reset sort indicators
  document.querySelectorAll('.sort-icon').forEach(icon => {
    icon.textContent = '↕️';
  });
  
  filterData();
}

// Modal functions
function openModal() {
  addModal.style.display = 'block';
  document.getElementById('newName').focus();
}

function closeModal() {
  addModal.style.display = 'none';
  addForm.reset();
}

// Add new item
function addNewItem(event) {
  event.preventDefault();
  
  const name = document.getElementById('newName').value.trim();
  const category = document.getElementById('newCategory').value;
  const price = parseInt(document.getElementById('newPrice').value);
  
  if (name && category && price) {
    const newItem = {
      id: nextId++,
      name: name,
      category: category,
      price: price
    };
    
    products.push(newItem);
    closeModal();
    filterData();
    
    // Highlight new item
    setTimeout(() => {
      const rows = document.querySelectorAll('#tableBody tr');
      const newRow = Array.from(rows).find(row => 
        row.textContent.includes(name)
      );
      if (newRow) {
        newRow.classList.add('highlight');
        setTimeout(() => newRow.classList.remove('highlight'), 2000);
      }
    }, 100);
  }
}

// Export to CSV
function exportToCSV() {
  const headers = ['ID', 'Name', 'Category', 'Price (PKR)'];
  const csvContent = [
    headers.join(','),
    ...currentData.map(item => [
      item.id,
      `"${item.name}"`,
      item.category,
      item.price
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `products-${new Date().toISOString().split('T')[0]}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
}

// Edit item function
function editItem(index) {
  const item = currentData[index];
  const newName = prompt('Edit product name:', item.name);
  if (newName && newName.trim()) {
    const originalIndex = products.findIndex(p => p.id === item.id);
    if (originalIndex !== -1) {
      products[originalIndex].name = newName.trim();
      filterData();
    }
  }
}

// Delete item function
function deleteItem(index) {
  const item = currentData[index];
  if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
    const originalIndex = products.findIndex(p => p.id === item.id);
    if (originalIndex !== -1) {
      products.splice(originalIndex, 1);
      filterData();
    }
  }
}

// Event listeners
searchInput.addEventListener("input", filterData);
categoryFilter.addEventListener("change", filterData);
priceFilter.addEventListener("change", filterData);
clearBtn.addEventListener("click", clearFilters);
addBtn.addEventListener("click", openModal);
exportBtn.addEventListener("click", exportToCSV);
addForm.addEventListener("submit", addNewItem);

// Close modal when clicking outside
window.addEventListener("click", (event) => {
  if (event.target === addModal) {
    closeModal();
  }
});

// Keyboard shortcuts
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
  if (event.ctrlKey && event.key === "n") {
    event.preventDefault();
    openModal();
  }
});

// Initialize table
renderTable(products);
updateStats(products);

// Start the application
console.log("Data table loaded successfully!");