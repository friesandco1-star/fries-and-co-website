// ====================================================================
// FRIES & CO. — PUBLIC WEBSITE DYNAMIC MENU & CLIENT INTEGRATION
// ====================================================================

// Mobile menu toggle
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });
}

// Copyright year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ====================================================================
// FALLBACK MENU DATA (Matches database seed for offline & initial display)
// ====================================================================
const FALLBACK_MENU = [
  {
    id: "f1",
    name: "Fries & Fizz",
    description: "Crispy Peri-Peri seasoned fries paired with an ice-cold refreshing beverage.",
    price: 230,
    category: "Combos",
    image_url: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 35
  },
  {
    id: "f2",
    name: "Snack Pair",
    description: "Corn Cheese Sandwich + Classic Golden Fries + Chilled Cold Drink.",
    price: 360,
    category: "Combos",
    image_url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 22
  },
  {
    id: "f3",
    name: "Loaded Meal",
    description: "Paneer Tikka Loaded Fries + Chilled Cold Drink + Extra Garlic Aioli Dip.",
    price: 400,
    category: "Combos",
    image_url: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 18
  },
  {
    id: "f4",
    name: "Share Box for 2",
    description: "Double loaded fries + Cheesy fries + Corn Cheese Sandwich + 2 Cold Drinks.",
    price: 550,
    category: "Combos",
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 12
  },
  {
    id: "f5",
    name: "Classic Salted Fries",
    description: "Crispy golden french fries freshly fried to perfection and lightly seasoned with sea salt.",
    price: 120,
    category: "Fries",
    image_url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 50
  },
  {
    id: "f6",
    name: "Peri-Peri Fries",
    description: "Hot golden crispy fries generously tossed in our signature tangy African peri-peri spice blend.",
    price: 150,
    category: "Fries",
    image_url: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 45
  },
  {
    id: "f7",
    name: "Cheesy Jalapeño Fries",
    description: "Crispy golden fries smothered in warm cheddar cheese sauce and fiery sliced jalapeños.",
    price: 190,
    category: "Fries",
    image_url: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 28
  },
  {
    id: "f8",
    name: "Paneer Tikka Loaded Fries",
    description: "Crispy fries piled high with smoky marinated paneer tikka, spicy tandoori drizzle and herbs.",
    price: 240,
    category: "Loaded Fries",
    image_url: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 20
  },
  {
    id: "f9",
    name: "Mexican Salsa Loaded",
    description: "Loaded fries topped with zesty Mexican tomato salsa, black beans, jalapeños and sour cream.",
    price: 230,
    category: "Loaded Fries",
    image_url: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 4
  },
  {
    id: "f10",
    name: "Corn Cheese Grilled Sandwich",
    description: "Golden-grilled bread stuffed with tender sweet corn, herbs and gooey melted mozzarella.",
    price: 160,
    category: "Sandwiches",
    image_url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85",
    is_featured: true,
    stock_quantity: 25
  },
  {
    id: "f11",
    name: "Paneer Tikka Club Sandwich",
    description: "Triple-decker toasted sandwich packed with spiced grilled paneer, crunchy veggies and mint mayo.",
    price: 210,
    category: "Sandwiches",
    image_url: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 0 // Demo out of stock
  },
  {
    id: "f12",
    name: "Chilled Cola (330ml Can)",
    description: "Refreshing fizzy cold beverage, served chilled.",
    price: 50,
    category: "Beverages",
    image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 60
  },
  {
    id: "f13",
    name: "Lemon Mint Sparkler",
    description: "Zesty freshly squeezed lemon juice with crushed mint leaves and sparkling soda.",
    price: 85,
    category: "Beverages",
    image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 30
  },
  {
    id: "f14",
    name: "Signature Garlic Aioli Dip",
    description: "Rich, silky and creamy roasted garlic dip crafted in-house to pair perfectly with hot fries.",
    price: 40,
    category: "Dips & Extras",
    image_url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 40
  },
  {
    id: "f15",
    name: "Spicy Peri-Peri Mayo Dip",
    description: "Fiery, zesty mayonnaise dip with a bold kick of peri-peri herbs.",
    price: 40,
    category: "Dips & Extras",
    image_url: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=85",
    is_featured: false,
    stock_quantity: 35
  }
];

let allProducts = [];
let activeCategory = "all";

// ====================================================================
// SUPABASE CLIENT INITIALIZATION & CONFIGURATION LOADER
// ====================================================================
async function getSupabaseCredentials() {
  // 1. Check localStorage for admin-saved credentials
  try {
    const saved = localStorage.getItem("fries_co_supabase_config");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.supabaseUrl && parsed.supabaseAnonKey) {
        return parsed;
      }
    }
  } catch (e) {}

  // 2. Fetch from Netlify Function endpoint /.netlify/functions/config
  try {
    const res = await fetch("/.netlify/functions/config");
    if (res.ok) {
      const data = await res.json();
      if (data.supabaseUrl && data.supabaseAnonKey) {
        return data;
      }
    }
  } catch (e) {}

  return null;
}

// ====================================================================
// FETCH DYNAMIC PRODUCTS FROM SUPABASE
// ====================================================================
async function loadProducts() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const creds = await getSupabaseCredentials();

  if (creds && window.supabase) {
    try {
      const client = window.supabase.createClient(creds.supabaseUrl, creds.supabaseAnonKey);
      const { data, error } = await client
        .from("products")
        .select("id, name, description, price, category, sku, image_url, is_featured, stock_quantity")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        // Format prices properly
        allProducts = data.map(p => ({
          ...p,
          price: Number(p.price) || 0
        }));
        renderMenu();
        return;
      }
    } catch (err) {
      console.warn("Could not load from Supabase, rendering fallback menu:", err);
    }
  }

  // Fallback to local catalog
  allProducts = [...FALLBACK_MENU];
  renderMenu();
}

// ====================================================================
// RENDER MENU CARDS
// ====================================================================
function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const filtered = activeCategory === "all"
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px 20px; color: #88776c; background: #fbf8f3; border: 1px dashed #dfd3c6; border-radius: 4px;">
        <p style="font-size: 15px; font-weight: 500; margin: 0 0 8px;">No items found in category "${escapeHtml(activeCategory)}".</p>
        <p style="font-size: 12px; margin: 0;">Check back soon or select another category above!</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const isOutOfStock = (item.stock_quantity !== undefined && item.stock_quantity <= 0);
    const tagText = isOutOfStock
      ? "OUT OF STOCK"
      : (item.is_featured ? "FEATURED" : item.category.toUpperCase());
    const isFeaturedTag = !isOutOfStock && item.is_featured;

    const waText = encodeURIComponent(
      `Hi Fries & Co! I'd like to place an order for: ${item.name} (₹${item.price}).`
    );
    const waLink = `https://wa.me/919766354708?text=${waText}`;

    const defaultImg = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85";
    const imgSrc = item.image_url || defaultImg;

    return `
      <article class="menu-card ${isOutOfStock ? 'is-out-of-stock' : ''}">
        <div class="menu-photo">
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.src='${defaultImg}'" />
          <span class="menu-tag ${isFeaturedTag ? 'tag-featured' : ''}">${escapeHtml(tagText)}</span>
          ${isOutOfStock ? '<span class="menu-tag-stock">Sold Out</span>' : ''}
        </div>
        <div class="menu-info">
          <div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.description || '')}</p>
          </div>
          <strong>₹${item.price}</strong>
        </div>
        <div class="menu-card-actions">
          ${isOutOfStock
            ? '<span class="card-btn-wa disabled">Temporarily Unavailable</span>'
            : `<a class="card-btn-wa" href="${waLink}" target="_blank" rel="noopener">WhatsApp Order ↗</a>`
          }
        </div>
      </article>
    `;
  }).join("");
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ====================================================================
// CATEGORY TABS EVENT LISTENERS
// ====================================================================
const categoryTabs = document.getElementById("categoryTabs");
if (categoryTabs) {
  categoryTabs.querySelectorAll(".category-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      categoryTabs.querySelectorAll(".category-tab").forEach(t => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCategory = tab.getAttribute("data-category") || "all";
      renderMenu();
    });
  });
}

// Start loading products
loadProducts();
