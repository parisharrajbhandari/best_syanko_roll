const menuData = {
    "ALL":{
        "Chicken Katti Rolls": [
            { name: "Chicken", price: 230 },
            { name: "Egg Chicken", price: 250 },
            { name: "Veg Chicken", price: 250 },
            { name: "DB Egg Chicken", price: 270 },
            { name: "Egg Veg Chicken", price: 260 },
            { name: "DB Chicken", price: 280 },
            { name: "Egg DB Chicken", price: 300 },
            { name: "DB Egg DB Chicken", price: 320 }
        ],
        "Paneer Katti Rolls": [
            { name: "Paneer", price: 230 },
            { name: "Egg Paneer", price: 250 },
            { name: "DB Veg DB Paneer", price: 300 },
            { name: "DB Paneer", price: 280 },
            { name: "DB Egg Paneer", price: 270 },
            { name: "Egg DB Paneer", price: 300 },
            { name: "Egg Veg Paneer", price: 270 },
            { name: "DB Egg DB Paneer", price: 320 }
        ],
        "Veg Katti Rolls": [
            { name: "Veg", price: 160 },
            { name: "DB Veg", price: 170 },
            { name: "Veg Paneer", price: 240 },
            { name: "DB Veg Paneer", price: 250 },
            { name: "Veg DB Paneer", price: 280 },
            { name: "DB Veg DB Paneer", price: 290 }
        ],
        "Egg Katti Rolls": [
            { name: "Egg", price: 150 },
            { name: "DB Egg", price: 170 },
            { name: "Egg Veg", price: 180 },
            { name: "Egg DB Veg", price: 190 },
            { name: "DB Egg Veg", price: 200 },
            { name: "DB Egg DB Veg", price: 220 }
        ],
        "Chillies": [
            { name: "Chips", price: 180 },
            { name: "Chicken", price: 270 },
            { name: "Paneer", price: 280 },
            { name: "Mushroom", price: 300 }
        ],"Chowmein": [
            { name: "Veg", price: 140 },
            { name: "Egg", price: 150 },
            { name: "Chicken", price: 180 },
            { name: "Mix", price: 250 }
        ], "Burgers": [
            { name: "Chicken with Fries", price: 210 },
            { name: "Chicken Cheese with Fries", price: 230 }
        ],
        "Chicken Momo": [
            { name: "Steam", price: 150 },
            { name: "Fried", price: 150 },
            { name: "Chopsey 'C'", price: 200 },
            { name: "Hot", price: 180 }
        ],
        "Sticks & Fried": [
            { name: "Sausage", price: 50 },
            { name: "French Fries", price: 150 },
            { name: "Wings (per piece)", price: 100 },
            { name: "Spiral Potato", price: 50 }
        ]
    },
    "Katti Rolls": {
        "Chicken Katti Rolls": [
            { name: "Chicken", price: 230 },
            { name: "Egg Chicken", price: 250 },
            { name: "Veg Chicken", price: 250 },
            { name: "DB Egg Chicken", price: 270 },
            { name: "Egg Veg Chicken", price: 260 },
            { name: "DB Chicken", price: 280 },
            { name: "Egg DB Chicken", price: 300 },
            { name: "DB Egg DB Chicken", price: 320 }
        ],
        "Paneer Katti Rolls": [
            { name: "Paneer", price: 230 },
            { name: "Egg Paneer", price: 250 },
            { name: "DB Veg DB Paneer", price: 300 },
            { name: "DB Paneer", price: 280 },
            { name: "DB Egg Paneer", price: 270 },
            { name: "Egg DB Paneer", price: 300 },
            { name: "Egg Veg Paneer", price: 270 },
            { name: "DB Egg DB Paneer", price: 320 }
        ],
        "Veg Katti Rolls": [
            { name: "Veg", price: 160 },
            { name: "DB Veg", price: 170 },
            { name: "Veg Paneer", price: 240 },
            { name: "DB Veg Paneer", price: 250 },
            { name: "Veg DB Paneer", price: 280 },
            { name: "DB Veg DB Paneer", price: 290 }
        ],
        "Egg Katti Rolls": [
            { name: "Egg", price: 150 },
            { name: "DB Egg", price: 170 },
            { name: "Egg Veg", price: 180 },
            { name: "Egg DB Veg", price: 190 },
            { name: "DB Egg Veg", price: 200 },
            { name: "DB Egg DB Veg", price: 220 }
        ]
    },
    "Chillies": {
        "Chillies": [
            { name: "Chips", price: 180 },
            { name: "Chicken", price: 270 },
            { name: "Paneer", price: 280 },
            { name: "Mushroom", price: 300 }
        ]
    },
    "Chowmein": {
        "Chowmein": [
            { name: "Veg", price: 140 },
            { name: "Egg", price: 150 },
            { name: "Chicken", price: 180 },
            { name: "Mix", price: 250 }
        ]
    },
    "Burger": {
        "Burgers": [
            { name: "Chicken with Fries", price: 210 },
            { name: "Chicken Cheese with Fries", price: 230 }
        ]
    },
    "Momo": {
        "Chicken Momo": [
            { name: "Steam", price: 150 },
            { name: "Fried", price: 150 },
            { name: "Chopsey 'C'", price: 200 },
            { name: "Hot", price: 180 }
        ]
    },
    "Sides": {
        "Sticks & Fried": [
            { name: "Sausage", price: 50 },
            { name: "French Fries", price: 150 },
            { name: "Wings (per piece)", price: 100 },
            { name: "Spiral Potato", price: 50 }
        ]
    }
};

let currentCategory = "Katti Rolls";
let searchQuery = "";

const categoryTabsEl = document.getElementById('categoryTabs');
const menuContainerEl = document.getElementById('menuContainer');
const searchInput = document.getElementById('searchInput');

function renderTabs() {
    const categories = Object.keys(menuData);
    categoryTabsEl.innerHTML = categories.map(category => `
        <button class="tab ${currentCategory === category ? 'active' : ''}" 
                onclick="setCategory('${category}')">
            ${category}
        </button>
    `).join('');
}

function renderMenu() {
    let html = '';
    let hasResults = false;

    if (searchQuery) {
        for (const [mainCat, subCats] of Object.entries(menuData)) {
            for (const [subCat, items] of Object.entries(subCats)) {
                const filteredItems = items.filter(item => 
                    item.name.toLowerCase().includes(searchQuery) || 
                    subCat.toLowerCase().includes(searchQuery)
                );
                
                if (filteredItems.length > 0) {
                    hasResults = true;
                    html += buildSectionHTML(subCat, filteredItems);
                }
            }
        }
    } else {
        const subCategories = menuData[currentCategory];
        for (const [subCat, items] of Object.entries(subCategories)) {
            hasResults = true;
            html += buildSectionHTML(subCat, items);
        }
    }

    if (!hasResults) {
        html = `<div class="no-results">No items found for "${searchQuery}"</div>`;
    }

    menuContainerEl.innerHTML = html;
}

function buildSectionHTML(title, items) {
    const itemsHtml = items.map(item => `
        <div class="menu-item">
            <span class="item-name">${item.name}</span>
            <span class="item-price">Rs. ${item.price}</span>
        </div>
    `).join('');

    return `
        <div class="category-section">
            <h2 class="sub-heading">${title}</h2>
            ${itemsHtml}
        </div>
    `;
}

window.setCategory = (category) => {
    currentCategory = category;
    searchQuery = ""; 
    searchInput.value = "";
    
    renderTabs();
    renderMenu();
    
    menuContainerEl.scrollTo({ top: 0, behavior: 'smooth' });
};

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    
    if (searchQuery) {
        Array.from(document.querySelectorAll('.tab')).forEach(tab => tab.classList.remove('active'));
    } else {
        renderTabs(); 
    }
    
    renderMenu();
});

renderTabs();
renderMenu();