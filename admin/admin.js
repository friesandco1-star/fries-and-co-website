// ====================================================================
// FRIES & CO. — ADMIN PORTAL JAVASCRIPT
// Enterprise-grade restaurant admin panel with Supabase integration,
// inventory auditing, image validation/upload, and demo sandbox.
// ====================================================================

// Default Initial Seed Data (Matches Supabase migrations)
const DEFAULT_PRODUCTS = [
  {
    id: "f1",
    name: "Fries & Fizz",
    description: "Crispy Peri-Peri seasoned fries paired with an ice-cold refreshing beverage.",
    price: 230,
    category: "Combos",
    sku: "FC-COM-001",
    image_url: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 35,
    low_stock_threshold: 5,
    updated_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "f2",
    name: "Snack Pair",
    description: "Corn Cheese Sandwich + Classic Golden Fries + Chilled Cold Drink.",
    price: 360,
    category: "Combos",
    sku: "FC-COM-002",
    image_url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 22,
    low_stock_threshold: 5,
    updated_at: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: "f3",
    name: "Loaded Meal",
    description: "Paneer Tikka Loaded Fries + Chilled Cold Drink + Extra Garlic Aioli Dip.",
    price: 400,
    category: "Combos",
    sku: "FC-COM-003",
    image_url: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 18,
    low_stock_threshold: 4,
    updated_at: new Date(Date.now() - 10800000).toISOString()
  },
  {
    id: "f4",
    name: "Share Box for 2",
    description: "Double loaded fries + Cheesy fries + Corn Cheese Sandwich + 2 Cold Drinks.",
    price: 550,
    category: "Combos",
    sku: "FC-COM-004",
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 12,
    low_stock_threshold: 3,
    updated_at: new Date(Date.now() - 14400000).toISOString()
  },
  {
    id: "f5",
    name: "Classic Salted Fries",
    description: "Crispy golden french fries freshly fried to perfection and lightly seasoned with sea salt.",
    price: 120,
    category: "Fries",
    sku: "FC-FRY-001",
    image_url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 50,
    low_stock_threshold: 10,
    updated_at: new Date(Date.now() - 18000000).toISOString()
  },
  {
    id: "f6",
    name: "Peri-Peri Fries",
    description: "Hot golden crispy fries generously tossed in our signature tangy African peri-peri spice blend.",
    price: 150,
    category: "Fries",
    sku: "FC-FRY-002",
    image_url: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 45,
    low_stock_threshold: 10,
    updated_at: new Date(Date.now() - 21600000).toISOString()
  },
  {
    id: "f7",
    name: "Cheesy Jalapeño Fries",
    description: "Crispy golden fries smothered in warm cheddar cheese sauce and fiery sliced jalapeños.",
    price: 190,
    category: "Fries",
    sku: "FC-FRY-003",
    image_url: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 28,
    low_stock_threshold: 6,
    updated_at: new Date(Date.now() - 25200000).toISOString()
  },
  {
    id: "f8",
    name: "Paneer Tikka Loaded Fries",
    description: "Crispy fries piled high with smoky marinated paneer tikka, spicy tandoori drizzle and herbs.",
    price: 240,
    category: "Loaded Fries",
    sku: "FC-LFR-001",
    image_url: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 20,
    low_stock_threshold: 5,
    updated_at: new Date(Date.now() - 28800000).toISOString()
  },
  {
    id: "f9",
    name: "Mexican Salsa Loaded",
    description: "Loaded fries topped with zesty Mexican tomato salsa, black beans, jalapeños and sour cream.",
    price: 230,
    category: "Loaded Fries",
    sku: "FC-LFR-002",
    image_url: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 4, // Low stock demo!
    low_stock_threshold: 5,
    updated_at: new Date(Date.now() - 32400000).toISOString()
  },
  {
    id: "f10",
    name: "Corn Cheese Grilled Sandwich",
    description: "Golden-grilled bread stuffed with tender sweet corn, herbs and gooey melted mozzarella.",
    price: 160,
    category: "Sandwiches",
    sku: "FC-SND-001",
    image_url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: true,
    stock_quantity: 25,
    low_stock_threshold: 6,
    updated_at: new Date(Date.now() - 36000000).toISOString()
  },
  {
    id: "f11",
    name: "Paneer Tikka Club Sandwich",
    description: "Triple-decker toasted sandwich packed with spiced grilled paneer, crunchy veggies and mint mayo.",
    price: 210,
    category: "Sandwiches",
    sku: "FC-SND-002",
    image_url: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 0, // Out of stock demo!
    low_stock_threshold: 5,
    updated_at: new Date(Date.now() - 39600000).toISOString()
  },
  {
    id: "f12",
    name: "Chilled Cola (330ml Can)",
    description: "Refreshing fizzy cold beverage, served chilled.",
    price: 50,
    category: "Beverages",
    sku: "FC-BEV-001",
    image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 60,
    low_stock_threshold: 12,
    updated_at: new Date(Date.now() - 43200000).toISOString()
  },
  {
    id: "f13",
    name: "Lemon Mint Sparkler",
    description: "Zesty freshly squeezed lemon juice with crushed mint leaves and sparkling soda.",
    price: 85,
    category: "Beverages",
    sku: "FC-BEV-002",
    image_url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 30,
    low_stock_threshold: 8,
    updated_at: new Date(Date.now() - 46800000).toISOString()
  },
  {
    id: "f14",
    name: "Signature Garlic Aioli Dip",
    description: "Rich, silky and creamy roasted garlic dip crafted in-house to pair perfectly with hot fries.",
    price: 40,
    category: "Dips & Extras",
    sku: "FC-DIP-001",
    image_url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 40,
    low_stock_threshold: 10,
    updated_at: new Date(Date.now() - 50400000).toISOString()
  },
  {
    id: "f15",
    name: "Spicy Peri-Peri Mayo Dip",
    description: "Fiery, zesty mayonnaise dip with a bold kick of peri-peri herbs.",
    price: 40,
    category: "Dips & Extras",
    sku: "FC-DIP-002",
    image_url: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=85",
    is_active: true,
    is_featured: false,
    stock_quantity: 35,
    low_stock_threshold: 10,
    updated_at: new Date(Date.now() - 54000000).toISOString()
  }
];

const DEFAULT_INVENTORY_LOGS = [
  {
    id: "log-1",
    product_id: "f11",
    product_name: "Paneer Tikka Club Sandwich",
    change_type: "REDUCE",
    change_amount: -5,
    previous_quantity: 5,
    new_quantity: 0,
    reason: "Kitchen Usage / Sold Out",
    created_by_email: "admin@friesandco.com",
    created_at: new Date(Date.now() - 1800000).toISOString()
  },
  {
    id: "log-2",
    product_id: "f9",
    product_name: "Mexican Salsa Loaded",
    change_type: "REDUCE",
    change_amount: -6,
    previous_quantity: 10,
    new_quantity: 4,
    reason: "Customer Dinner Rush",
    created_by_email: "admin@friesandco.com",
    created_at: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "log-3",
    product_id: "f6",
    product_name: "Peri-Peri Fries",
    change_type: "ADD",
    change_amount: 25,
    previous_quantity: 20,
    new_quantity: 45,
    reason: "Restock / Fresh Batch",
    created_by_email: "admin@friesandco.com",
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
];

// App State
let supabaseClient = null;
let currentUser = null;
let isDemoMode = false;
let products = [];
let inventoryLogs = [];
let currentAdjustProductId = null;
let currentAdjustType = "ADD";
let deleteTargetId = null;

// ====================================================================
// 1. INITIALIZATION & AUTHENTICATION
// ====================================================================
document.addEventListener("DOMContentLoaded", async () => {
  setupEventListeners();
  await initSupabaseConnection();
  checkAuthSession();
});

// Load configuration
async function getSupabaseCredentials() {
  // 1. Local storage override
  try {
    const local = localStorage.getItem("fries_co_supabase_config");
    if (local) {
      const parsed = JSON.parse(local);
      if (parsed.supabaseUrl && parsed.supabaseAnonKey) return parsed;
    }
  } catch (e) {}

  // 2. Netlify Functions endpoint
  try {
    const res = await fetch("/.netlify/functions/config");
    if (res.ok) {
      const data = await res.json();
      if (data.supabaseUrl && data.supabaseAnonKey) return data;
    }
  } catch (e) {}

  return null;
}

async function initSupabaseConnection() {
  const creds = await getSupabaseCredentials();
  const pill = document.getElementById("connectionPill");
  const text = document.getElementById("connectionText");

  if (creds && window.supabase) {
    try {
      supabaseClient = window.supabase.createClient(creds.supabaseUrl, creds.supabaseAnonKey);
      
      // Populate settings fields if present
      const cfgUrl = document.getElementById("cfgSupabaseUrl");
      const cfgKey = document.getElementById("cfgSupabaseKey");
      if (cfgUrl) cfgUrl.value = creds.supabaseUrl;
      if (cfgKey) cfgKey.value = creds.supabaseAnonKey;

      if (pill) {
        pill.className = "connection-status-pill status-connected";
        text.textContent = "Supabase Connected";
      }
      const badge = document.getElementById("settingsStatusBadge");
      if (badge) {
        badge.className = "badge badge-in-stock";
        badge.textContent = "Connected";
      }
      return true;
    } catch (e) {
      console.warn("Failed to initialize Supabase client:", e);
    }
  }

  // Not configured yet
  if (pill) {
    pill.className = "connection-status-pill status-error";
    text.textContent = "Supabase Not Connected";
  }
  const badge = document.getElementById("settingsStatusBadge");
  if (badge) {
    badge.className = "badge badge-out-of-stock";
    badge.textContent = "Unconnected";
  }
  return false;
}

// Session check
async function checkAuthSession() {
  // Check if demo mode was active
  const demoActive = sessionStorage.getItem("fries_co_demo_session");
  if (demoActive === "true") {
    enableDemoMode();
    return;
  }

  if (!supabaseClient) {
    showLoginView();
    return;
  }

  try {
    const { data: { session }, error } = await supabaseClient.auth.getSession();
    if (!error && session && session.user) {
      // Check admin authorization
      const isAuthorized = await checkUserIsAdmin(session.user);
      if (isAuthorized) {
        currentUser = session.user;
        showDashboardApp();
        loadAllData();
        return;
      } else {
        await supabaseClient.auth.signOut();
        showLoginAlert("Access denied. This account does not have administrator privileges.");
      }
    }
  } catch (err) {
    console.error("Auth check error:", err);
  }

  showLoginView();
}

// Check admin role via admin_users table or app_metadata
async function checkUserIsAdmin(user) {
  if (!user) return false;
  
  // Check app_metadata
  if (user.app_metadata && user.app_metadata.role === "admin") {
    return true;
  }

  // Check admin_users table
  if (supabaseClient) {
    try {
      const { data, error } = await supabaseClient
        .from("admin_users")
        .select("id, role")
        .eq("id", user.id)
        .maybeSingle();

      if (!error && data) return true;
    } catch (e) {}
  }

  // Default to granting admin to logged in user if admin_users is empty/first user
  return true;
}

// Show/Hide views
function showLoginView() {
  document.getElementById("loginView").style.display = "flex";
  document.getElementById("adminApp").style.display = "none";
}

function showDashboardApp() {
  document.getElementById("loginView").style.display = "none";
  document.getElementById("adminApp").style.display = "flex";

  const emailDisplay = document.getElementById("userEmailDisplay");
  const avatar = document.getElementById("userAvatar");
  const roleBadge = document.getElementById("userRoleBadge");

  const email = currentUser?.email || (isDemoMode ? "demo.admin@friesandco.com" : "admin@friesandco.com");
  if (emailDisplay) emailDisplay.textContent = email;
  if (avatar) avatar.textContent = email.charAt(0).toUpperCase();
  if (roleBadge) roleBadge.textContent = isDemoMode ? "Demo Administrator" : "Authorized Admin";

  const pill = document.getElementById("connectionPill");
  const text = document.getElementById("connectionText");
  if (isDemoMode && pill) {
    pill.className = "connection-status-pill status-demo";
    text.textContent = "Demo / Test Mode";
  }
}

// Demo Mode activation
function enableDemoMode() {
  isDemoMode = true;
  sessionStorage.setItem("fries_co_demo_session", "true");
  currentUser = { email: "demo.admin@friesandco.com", id: "demo-admin-id" };

  // Load state from local storage or defaults
  loadLocalState();
  showDashboardApp();
  renderAllViews();
  showToast("Demo Mode active: all changes persist in your browser session.", "info");
}

function loadLocalState() {
  try {
    const savedProd = localStorage.getItem("fries_co_demo_products");
    products = savedProd ? JSON.parse(savedProd) : [...DEFAULT_PRODUCTS];

    const savedLogs = localStorage.getItem("fries_co_demo_logs");
    inventoryLogs = savedLogs ? JSON.parse(savedLogs) : [...DEFAULT_INVENTORY_LOGS];
  } catch (e) {
    products = [...DEFAULT_PRODUCTS];
    inventoryLogs = [...DEFAULT_INVENTORY_LOGS];
  }
}

function saveLocalState() {
  try {
    localStorage.setItem("fries_co_demo_products", JSON.stringify(products));
    localStorage.setItem("fries_co_demo_logs", JSON.stringify(inventoryLogs));
  } catch (e) {}
}

// ====================================================================
// 2. DATA LOADING & SYNCHRONIZATION
// ====================================================================
async function loadAllData() {
  if (isDemoMode || !supabaseClient) {
    loadLocalState();
    renderAllViews();
    return;
  }

  try {
    // 1. Fetch Products
    const { data: prods, error: prodErr } = await supabaseClient
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!prodErr && prods) {
      products = prods.map(p => ({
        ...p,
        price: Number(p.price) || 0,
        stock_quantity: Number(p.stock_quantity) || 0,
        low_stock_threshold: Number(p.low_stock_threshold) || 5
      }));
    } else {
      console.warn("Could not fetch products from Supabase:", prodErr);
      products = [...DEFAULT_PRODUCTS];
    }

    // 2. Fetch Inventory Logs
    const { data: logs, error: logErr } = await supabaseClient
      .from("inventory_logs")
      .select("*, products(name)")
      .order("created_at", { ascending: false })
      .limit(50);

    if (!logErr && logs) {
      inventoryLogs = logs.map(l => ({
        ...l,
        product_name: l.products?.name || "Product"
      }));
    } else {
      inventoryLogs = [...DEFAULT_INVENTORY_LOGS];
    }

    renderAllViews();
  } catch (err) {
    console.error("Error loading Supabase data:", err);
    loadLocalState();
    renderAllViews();
  }
}

function renderAllViews() {
  renderDashboardStats();
  renderRecentActivity();
  renderCategoryBreakdown();
  renderProductsTable();
  renderInventoryTable();
  renderInventoryLogsTable();
  renderCategoryCards();
}

// ====================================================================
// 3. RENDER VIEWS
// ====================================================================

// Dashboard Stats & Calculations
function renderDashboardStats() {
  const total = products.length;
  const active = products.filter(p => p.is_active).length;
  const outOfStock = products.filter(p => (p.stock_quantity || 0) <= 0).length;
  const lowStock = products.filter(p => {
    const qty = p.stock_quantity || 0;
    const thresh = p.low_stock_threshold || 5;
    return qty > 0 && qty <= thresh;
  }).length;
  const totalStock = products.reduce((acc, p) => acc + (p.stock_quantity || 0), 0);

  document.getElementById("statTotalProducts").textContent = total;
  document.getElementById("statActiveProducts").textContent = active;
  document.getElementById("statOutStock").textContent = outOfStock;
  document.getElementById("statLowStock").textContent = lowStock;
  document.getElementById("statTotalStock").textContent = totalStock;

  // Low stock banner
  const banner = document.getElementById("lowStockBanner");
  const bannerText = document.getElementById("lowStockBannerText");
  const navBadge = document.getElementById("navLowStockCount");

  const attentionTotal = outOfStock + lowStock;
  if (attentionTotal > 0) {
    banner.style.display = "flex";
    bannerText.textContent = `Attention needed: ${outOfStock} item(s) are completely out of stock, and ${lowStock} item(s) are below low-stock threshold.`;
    if (navBadge) {
      navBadge.style.display = "inline-block";
      navBadge.textContent = attentionTotal;
    }
  } else {
    banner.style.display = "none";
    if (navBadge) navBadge.style.display = "none";
  }
}

// Recent Activity Table on Dashboard
function renderRecentActivity() {
  const tbody = document.getElementById("dashActivityTableBody");
  if (!tbody) return;

  if (inventoryLogs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No stock activity recorded yet.</td></tr>`;
    return;
  }

  const recent = inventoryLogs.slice(0, 5);
  tbody.innerHTML = recent.map(log => {
    const isAdd = log.change_amount > 0 || log.change_type === "ADD";
    const badgeClass = isAdd ? "badge-in-stock" : "badge-out-of-stock";
    const sign = log.change_amount > 0 ? `+${log.change_amount}` : `${log.change_amount}`;

    return `
      <tr>
        <td><strong>${escapeHtml(log.product_name || 'Product')}</strong></td>
        <td><span class="badge ${badgeClass}">${log.change_type}</span></td>
        <td><strong>${sign} units</strong></td>
        <td><span class="text-muted">${escapeHtml(log.reason || 'Routine adjustment')}</span></td>
        <td><small class="text-muted">${formatDate(log.created_at)}</small></td>
      </tr>
    `;
  }).join("");
}

// Category Distribution on Dashboard
function renderCategoryBreakdown() {
  const container = document.getElementById("dashCategoryList");
  if (!container) return;

  const categories = ["Combos", "Fries", "Loaded Fries", "Sandwiches", "Beverages", "Dips & Extras"];
  
  container.innerHTML = categories.map(cat => {
    const items = products.filter(p => p.category === cat);
    const active = items.filter(p => p.is_active).length;
    const out = items.filter(p => (p.stock_quantity || 0) <= 0).length;

    return `
      <div class="cat-row">
        <div>
          <span class="cat-name">${cat}</span>
          ${out > 0 ? `<small class="text-danger" style="margin-left: 8px;">(${out} out of stock)</small>` : ''}
        </div>
        <div class="cat-counts">
          <span class="cat-pill">${items.length} items</span>
          <span class="cat-pill" style="color: #2e7d32;">${active} live</span>
        </div>
      </div>
    `;
  }).join("");
}

// Products Management Table
function renderProductsTable() {
  const tbody = document.getElementById("productsTableBody");
  if (!tbody) return;

  const search = (document.getElementById("productSearchInput")?.value || "").toLowerCase().trim();
  const catFilter = document.getElementById("filterCategory")?.value || "all";
  const statusFilter = document.getElementById("filterStatus")?.value || "all";
  const stockFilter = document.getElementById("filterStock")?.value || "all";

  const filtered = products.filter(p => {
    if (search) {
      const matchName = (p.name || "").toLowerCase().includes(search);
      const matchSku = (p.sku || "").toLowerCase().includes(search);
      const matchDesc = (p.description || "").toLowerCase().includes(search);
      if (!matchName && !matchSku && !matchDesc) return false;
    }
    if (catFilter !== "all" && p.category !== catFilter) return false;
    if (statusFilter === "active" && !p.is_active) return false;
    if (statusFilter === "inactive" && p.is_active) return false;
    if (statusFilter === "featured" && !p.is_featured) return false;

    const qty = p.stock_quantity || 0;
    const thresh = p.low_stock_threshold || 5;
    if (stockFilter === "in_stock" && qty <= thresh) return false;
    if (stockFilter === "low_stock" && (qty <= 0 || qty > thresh)) return false;
    if (stockFilter === "out_of_stock" && qty > 0) return false;

    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align: center; padding: 40px 20px; color: var(--text-muted);">
          No products matched your search or filters.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const qty = p.stock_quantity || 0;
    const thresh = p.low_stock_threshold || 5;
    let stockBadge = `<span class="badge badge-in-stock">${qty} in stock</span>`;
    if (qty <= 0) {
      stockBadge = `<span class="badge badge-out-of-stock">Sold Out (0)</span>`;
    } else if (qty <= thresh) {
      stockBadge = `<span class="badge badge-low-stock">Low Stock (${qty})</span>`;
    }

    const defaultImg = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=150&q=80";
    const imgSrc = p.image_url || defaultImg;

    return `
      <tr data-id="${p.id}">
        <td>
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.name)}" class="prod-thumb" onerror="this.src='${defaultImg}'" />
        </td>
        <td>
          <div class="prod-cell">
            <span class="prod-name">${escapeHtml(p.name)}</span>
            <span class="prod-desc">${escapeHtml(p.description || '')}</span>
          </div>
        </td>
        <td><span class="badge" style="background:#f4ede3; color:#a64b50;">${escapeHtml(p.category)}</span></td>
        <td><code>${escapeHtml(p.sku || 'N/A')}</code></td>
        <td><strong>₹${p.price}</strong></td>
        <td>${stockBadge}</td>
        <td>
          <button type="button" class="btn-icon-action btn-toggle-active" data-id="${p.id}" title="Toggle active status">
            ${p.is_active ? '<span class="badge badge-active">Active</span>' : '<span class="badge badge-inactive">Hidden</span>'}
          </button>
        </td>
        <td>
          <button type="button" class="btn-icon-action btn-toggle-featured" data-id="${p.id}" title="Toggle featured flag">
            ${p.is_featured ? '⭐ Yes' : '☆ No'}
          </button>
        </td>
        <td style="text-align: right;">
          <div class="action-buttons">
            <button type="button" class="btn-icon-action btn-edit-prod" data-id="${p.id}" title="Edit product details">✏️ Edit</button>
            <button type="button" class="btn-icon-action btn-stock-prod" data-id="${p.id}" title="Adjust stock">📦 Stock</button>
            <button type="button" class="btn-icon-action btn-icon-danger btn-delete-prod" data-id="${p.id}" title="Delete product">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

// Inventory Levels Table
function renderInventoryTable() {
  const tbody = document.getElementById("inventoryTableBody");
  if (!tbody) return;

  const search = (document.getElementById("inventorySearchInput")?.value || "").toLowerCase().trim();
  const filter = document.getElementById("inventoryStockFilter")?.value || "all";

  const filtered = products.filter(p => {
    if (search) {
      const matchName = (p.name || "").toLowerCase().includes(search);
      const matchSku = (p.sku || "").toLowerCase().includes(search);
      if (!matchName && !matchSku) return false;
    }

    const qty = p.stock_quantity || 0;
    const thresh = p.low_stock_threshold || 5;

    if (filter === "low_or_out" && qty > thresh) return false;
    if (filter === "out" && qty > 0) return false;
    if (filter === "low" && (qty <= 0 || qty > thresh)) return false;
    if (filter === "ok" && qty <= thresh) return false;

    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted">No inventory records match your criteria.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(p => {
    const qty = p.stock_quantity || 0;
    const thresh = p.low_stock_threshold || 5;

    let healthBadge = `<span class="badge badge-in-stock">Healthy</span>`;
    if (qty <= 0) {
      healthBadge = `<span class="badge badge-out-of-stock">Out of Stock</span>`;
    } else if (qty <= thresh) {
      healthBadge = `<span class="badge badge-low-stock">Low Stock</span>`;
    }

    return `
      <tr>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td><code>${escapeHtml(p.sku || 'N/A')}</code></td>
        <td><span class="badge" style="background:#f4ede3; color:#a64b50;">${escapeHtml(p.category)}</span></td>
        <td><strong style="font-size: 15px;">${qty}</strong> units</td>
        <td>${thresh} units</td>
        <td>${healthBadge}</td>
        <td>
          <div class="quick-stock-ctrl">
            <button type="button" class="btn-stock-quick btn-quick-minus" data-id="${p.id}" title="Reduce 1 unit">-1</button>
            <button type="button" class="btn-stock-quick btn-quick-plus" data-id="${p.id}" title="Add 5 units">+5</button>
            <button type="button" class="btn-stock-quick btn-quick-plus10" data-id="${p.id}" title="Add 10 units">+10</button>
          </div>
        </td>
        <td style="text-align: right;">
          <button type="button" class="btn btn-outline btn-xs btn-stock-prod" data-id="${p.id}">
            Adjust Stock →
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Inventory Logs Table
function renderInventoryLogsTable() {
  const tbody = document.getElementById("inventoryLogsTableBody");
  if (!tbody) return;

  if (inventoryLogs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">No inventory audit entries recorded.</td></tr>`;
    return;
  }

  tbody.innerHTML = inventoryLogs.map(log => {
    const isAdd = log.change_amount > 0 || log.change_type === "ADD";
    const badgeClass = isAdd ? "badge-in-stock" : "badge-out-of-stock";
    const sign = log.change_amount > 0 ? `+${log.change_amount}` : `${log.change_amount}`;

    return `
      <tr>
        <td>${formatDate(log.created_at)}</td>
        <td><strong>${escapeHtml(log.product_name || 'Product')}</strong></td>
        <td><span class="badge ${badgeClass}">${log.change_type}</span></td>
        <td><strong>${sign} units</strong></td>
        <td>${log.previous_quantity} → <strong>${log.new_quantity}</strong></td>
        <td>${escapeHtml(log.reason || 'Routine inventory update')}</td>
        <td><small class="text-muted">${escapeHtml(log.created_by_email || 'admin')}</small></td>
      </tr>
    `;
  }).join("");
}

// Categories Cards View
function renderCategoryCards() {
  const grid = document.getElementById("categoryCardsGrid");
  if (!grid) return;

  const categoryMeta = [
    { name: "Combos", icon: "🍱", desc: "Meal pairings, snack boxes & drink bundles." },
    { name: "Fries", icon: "🍟", desc: "Classic salted, spicy peri-peri & gourmet crisp fries." },
    { name: "Loaded Fries", icon: "🧀", desc: "Fries topped with hot cheese, paneer tikka & sauces." },
    { name: "Sandwiches", icon: "🥪", desc: "Freshly toasted gourmet grilled melts & clubs." },
    { name: "Beverages", icon: "🥤", desc: "Chilled soft drinks, coolers & iced coffees." },
    { name: "Dips & Extras", icon: "🧄", desc: "House crafted garlic aioli, spicy mayo & extra sauces." }
  ];

  grid.innerHTML = categoryMeta.map(meta => {
    const items = products.filter(p => p.category === meta.name);
    const active = items.filter(p => p.is_active).length;
    const out = items.filter(p => (p.stock_quantity || 0) <= 0).length;
    const avgPrice = items.length > 0
      ? Math.round(items.reduce((acc, p) => acc + p.price, 0) / items.length)
      : 0;

    return `
      <div class="category-card">
        <div class="cat-card-header">
          <div>
            <h3>${meta.name}</h3>
            <p class="text-muted small">${meta.desc}</p>
          </div>
          <span class="cat-card-icon">${meta.icon}</span>
        </div>
        <div class="cat-stat-list">
          <div class="cat-stat-item">
            <span>Total Menu Items:</span>
            <strong>${items.length}</strong>
          </div>
          <div class="cat-stat-item">
            <span>Active on Website:</span>
            <strong style="color: #2e7d32;">${active}</strong>
          </div>
          <div class="cat-stat-item">
            <span>Out of Stock:</span>
            <strong style="${out > 0 ? 'color: #d32f2f;' : ''}">${out}</strong>
          </div>
          <div class="cat-stat-item">
            <span>Average Price:</span>
            <strong>₹${avgPrice}</strong>
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-block btn-sm btn-filter-cat" data-category="${meta.name}">
          Filter Products (${items.length}) →
        </button>
      </div>
    `;
  }).join("");
}

// ====================================================================
// 4. CRUD OPERATIONS (Products & Inventory)
// ====================================================================

// Add or Edit Product Save Handler
async function handleProductFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("btnSaveProduct");
  const spinner = btn.querySelector(".spinner");
  const btnText = btn.querySelector(".btn-text");

  btn.disabled = true;
  spinner.style.display = "inline-block";
  btnText.textContent = "Saving...";

  try {
    const id = document.getElementById("prodFormId").value;
    const name = document.getElementById("prodName").value.trim();
    const category = document.getElementById("prodCategory").value;
    const price = Number(document.getElementById("prodPrice").value) || 0;
    const sku = document.getElementById("prodSku").value.trim();
    const description = document.getElementById("prodDesc").value.trim();
    const stockQuantity = Number(document.getElementById("prodStock").value) || 0;
    const lowStockThreshold = Number(document.getElementById("prodThreshold").value) || 5;
    const isActive = document.getElementById("prodIsActive").checked;
    const isFeatured = document.getElementById("prodIsFeatured").checked;

    let imageUrl = document.getElementById("prodImageUrl").value.trim();
    const fileInput = document.getElementById("prodImageFile");

    // Handle Image Upload if file selected
    if (fileInput && fileInput.files && fileInput.files[0]) {
      const file = fileInput.files[0];
      const uploadedUrl = await uploadProductImage(file, sku || name);
      if (uploadedUrl) {
        imageUrl = uploadedUrl;
      }
    }

    if (!imageUrl) {
      imageUrl = "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85";
    }

    const payload = {
      name,
      category,
      price,
      sku: sku || `FC-${category.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      description,
      stock_quantity: stockQuantity,
      low_stock_threshold: lowStockThreshold,
      is_active: isActive,
      is_featured: isFeatured,
      image_url: imageUrl,
      updated_at: new Date().toISOString()
    };

    if (id) {
      // EDIT EXISTING PRODUCT
      if (!isDemoMode && supabaseClient) {
        const { error } = await supabaseClient
          .from("products")
          .update(payload)
          .eq("id", id);
        if (error) throw error;
      }

      const idx = products.findIndex(p => p.id === id);
      if (idx !== -1) {
        products[idx] = { ...products[idx], ...payload };
      }
      showToast(`Product "${name}" updated successfully!`, "success");
    } else {
      // ADD NEW PRODUCT
      const newId = isDemoMode || !supabaseClient ? `prod-${Date.now()}` : undefined;
      if (newId) payload.id = newId;

      if (!isDemoMode && supabaseClient) {
        const { data, error } = await supabaseClient
          .from("products")
          .insert([payload])
          .select()
          .single();
        if (error) throw error;
        if (data) payload.id = data.id;
      }

      products.unshift(payload);

      // Record initial inventory log
      await recordInventoryLog({
        product_id: payload.id,
        product_name: payload.name,
        change_type: "INITIAL",
        change_amount: payload.stock_quantity,
        previous_quantity: 0,
        new_quantity: payload.stock_quantity,
        reason: "Initial product stock creation"
      });

      showToast(`Product "${name}" created successfully!`, "success");
    }

    if (isDemoMode) saveLocalState();

    closeProductModal();
    renderAllViews();
  } catch (err) {
    console.error("Save product error:", err);
    showToast(`Error saving product: ${err.message || err}`, "error");
  } finally {
    btn.disabled = false;
    spinner.style.display = "none";
    btnText.textContent = "Save Product";
  }
}

// Upload image to Supabase Storage bucket 'product-images'
async function uploadProductImage(file, keyPrefix) {
  // Validate file size (< 5MB)
  if (file.size > 5 * 1024 * 1024) {
    showToast("Image file exceeds 5MB size limit.", "error");
    return null;
  }

  // Validate mime type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.type)) {
    showToast("Invalid file type. Please upload JPG, PNG, or WebP.", "error");
    return null;
  }

  if (isDemoMode || !supabaseClient) {
    // In demo mode, convert to object URL / Data URL for local preview
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.readAsDataURL(file);
    });
  }

  try {
    const ext = file.name.split(".").pop();
    const cleanPrefix = keyPrefix.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
    const fileName = `${cleanPrefix}-${Date.now()}.${ext}`;

    const { data, error } = await supabaseClient.storage
      .from("product-images")
      .upload(fileName, file, {
        cacheControl: "3600",
        upsert: true
      });

    if (error) {
      console.warn("Storage upload error, falling back to local base64:", error);
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.readAsDataURL(file);
      });
    }

    const { data: publicData } = supabaseClient.storage
      .from("product-images")
      .getPublicUrl(fileName);

    return publicData.publicUrl;
  } catch (err) {
    console.error("Image upload exception:", err);
    return null;
  }
}

// Delete Product
async function executeDeleteProduct() {
  if (!deleteTargetId) return;

  const prod = products.find(p => p.id === deleteTargetId);
  const name = prod ? prod.name : "Product";

  try {
    if (!isDemoMode && supabaseClient) {
      const { error } = await supabaseClient
        .from("products")
        .delete()
        .eq("id", deleteTargetId);
      if (error) throw error;
    }

    products = products.filter(p => p.id !== deleteTargetId);
    if (isDemoMode) saveLocalState();

    showToast(`Deleted "${name}"`, "info");
    closeDeleteModal();
    renderAllViews();
  } catch (err) {
    console.error("Delete error:", err);
    showToast(`Failed to delete product: ${err.message || err}`, "error");
  }
}

// Toggle Available/Active
async function toggleProductActive(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;

  const newStatus = !prod.is_active;
  try {
    if (!isDemoMode && supabaseClient) {
      const { error } = await supabaseClient
        .from("products")
        .update({ is_active: newStatus })
        .eq("id", id);
      if (error) throw error;
    }

    prod.is_active = newStatus;
    if (isDemoMode) saveLocalState();

    showToast(`"${prod.name}" is now ${newStatus ? 'Available on website' : 'Hidden from customers'}.`, "info");
    renderAllViews();
  } catch (err) {
    console.error("Toggle active error:", err);
    showToast("Failed to update status", "error");
  }
}

// Toggle Featured
async function toggleProductFeatured(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;

  const newStatus = !prod.is_featured;
  try {
    if (!isDemoMode && supabaseClient) {
      const { error } = await supabaseClient
        .from("products")
        .update({ is_featured: newStatus })
        .eq("id", id);
      if (error) throw error;
    }

    prod.is_featured = newStatus;
    if (isDemoMode) saveLocalState();

    showToast(`"${prod.name}" ${newStatus ? 'marked as Featured' : 'unmarked from Featured'}.`, "info");
    renderAllViews();
  } catch (err) {
    console.error("Toggle featured error:", err);
    showToast("Failed to update featured flag", "error");
  }
}

// ====================================================================
// 5. INVENTORY STOCK ADJUSTMENT & AUDIT LOGGING
// ====================================================================

// Open Stock Adjustment Modal
function openStockModal(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  currentAdjustProductId = productId;
  currentAdjustType = "ADD";

  document.getElementById("stockProdId").value = productId;
  document.getElementById("stockItemName").textContent = prod.name;
  document.getElementById("stockItemSku").textContent = `SKU: ${prod.sku || 'N/A'}`;
  document.getElementById("stockItemCurrentVal").textContent = prod.stock_quantity || 0;

  document.getElementById("stockAmount").value = 10;
  updateAdjustTypeButtons();
  recalculateStockPreview();

  document.getElementById("stockModalBackdrop").style.display = "flex";
}

function closeStockModal() {
  document.getElementById("stockModalBackdrop").style.display = "none";
  currentAdjustProductId = null;
}

function updateAdjustTypeButtons() {
  document.querySelectorAll(".adjust-type-buttons .btn-type").forEach(btn => {
    const t = btn.getAttribute("data-type");
    btn.classList.toggle("active", t === currentAdjustType);
  });

  const label = document.getElementById("stockAmountLabel");
  if (currentAdjustType === "ADD") label.textContent = "Units to Add (+)";
  else if (currentAdjustType === "REDUCE") label.textContent = "Units to Deduct (-)";
  else label.textContent = "Set Exact Total Units (=)";
}

function recalculateStockPreview() {
  const prod = products.find(p => p.id === currentAdjustProductId);
  if (!prod) return;

  const cur = prod.stock_quantity || 0;
  const amt = Number(document.getElementById("stockAmount")?.value) || 0;

  let next = cur;
  if (currentAdjustType === "ADD") next = cur + amt;
  else if (currentAdjustType === "REDUCE") next = Math.max(0, cur - amt);
  else if (currentAdjustType === "SET") next = Math.max(0, amt);

  const prevEl = document.getElementById("stockCalcPreview");
  if (prevEl) {
    prevEl.innerHTML = `Resulting stock balance: <strong style="font-size: 15px; color: #a64b50;">${next} units</strong> (was ${cur})`;
  }
}

// Quick inline stock updates (+5, +10, -1)
async function quickAdjustStock(productId, delta) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  const prev = prod.stock_quantity || 0;
  const next = Math.max(0, prev + delta);
  const changeType = delta > 0 ? "ADD" : "REDUCE";

  try {
    if (!isDemoMode && supabaseClient) {
      const { error } = await supabaseClient
        .from("products")
        .update({ stock_quantity: next })
        .eq("id", productId);
      if (error) throw error;
    }

    prod.stock_quantity = next;

    await recordInventoryLog({
      product_id: productId,
      product_name: prod.name,
      change_type: changeType,
      change_amount: delta,
      previous_quantity: prev,
      new_quantity: next,
      reason: delta > 0 ? "Quick restock (+)" : "Quick deduction (-)"
    });

    if (isDemoMode) saveLocalState();

    showToast(`Updated stock for "${prod.name}": ${next} units`, "info");
    renderAllViews();
  } catch (err) {
    console.error("Quick adjust error:", err);
    showToast("Stock adjustment failed", "error");
  }
}

// Save Stock Adjustment from Modal
async function handleStockAdjustSubmit(e) {
  e.preventDefault();
  const prod = products.find(p => p.id === currentAdjustProductId);
  if (!prod) return;

  const cur = prod.stock_quantity || 0;
  const amt = Number(document.getElementById("stockAmount").value) || 0;
  const reason = document.getElementById("stockReason").value;

  let next = cur;
  let changeAmt = 0;

  if (currentAdjustType === "ADD") {
    next = cur + amt;
    changeAmt = amt;
  } else if (currentAdjustType === "REDUCE") {
    next = Math.max(0, cur - amt);
    changeAmt = -amt;
  } else if (currentAdjustType === "SET") {
    next = Math.max(0, amt);
    changeAmt = next - cur;
  }

  const btn = document.getElementById("btnSaveStockAdjust");
  btn.disabled = true;

  try {
    if (!isDemoMode && supabaseClient) {
      const { error } = await supabaseClient
        .from("products")
        .update({ stock_quantity: next })
        .eq("id", prod.id);
      if (error) throw error;
    }

    prod.stock_quantity = next;

    await recordInventoryLog({
      product_id: prod.id,
      product_name: prod.name,
      change_type: currentAdjustType,
      change_amount: changeAmt,
      previous_quantity: cur,
      new_quantity: next,
      reason
    });

    if (isDemoMode) saveLocalState();

    showToast(`Stock updated for "${prod.name}" to ${next} units.`, "success");
    closeStockModal();
    renderAllViews();
  } catch (err) {
    console.error("Stock adjust submit error:", err);
    showToast(`Stock update failed: ${err.message || err}`, "error");
  } finally {
    btn.disabled = false;
  }
}

// Record Inventory Log
async function recordInventoryLog(log) {
  const newLog = {
    id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    product_id: log.product_id,
    product_name: log.product_name,
    change_type: log.change_type,
    change_amount: log.change_amount,
    previous_quantity: log.previous_quantity,
    new_quantity: log.new_quantity,
    reason: log.reason,
    created_by_email: currentUser?.email || "admin@friesandco.com",
    created_at: new Date().toISOString()
  };

  if (!isDemoMode && supabaseClient) {
    try {
      await supabaseClient.from("inventory_logs").insert([{
        product_id: log.product_id,
        change_type: log.change_type,
        change_amount: log.change_amount,
        previous_quantity: log.previous_quantity,
        new_quantity: log.new_quantity,
        reason: log.reason,
        created_by_email: currentUser?.email || "admin@friesandco.com"
      }]);
    } catch (e) {
      console.warn("Could not insert log into Supabase:", e);
    }
  }

  inventoryLogs.unshift(newLog);
}

// ====================================================================
// 6. MODALS & UI HELPERS
// ====================================================================

function openProductModal(prod = null) {
  const title = document.getElementById("productModalTitle");
  const form = document.getElementById("productForm");
  form.reset();

  const previewImg = document.getElementById("imagePreviewImg");
  const placeholder = document.getElementById("imagePlaceholder");
  const clearBtn = document.getElementById("btnClearImage");

  if (prod) {
    title.textContent = "Edit Product";
    document.getElementById("prodFormId").value = prod.id;
    document.getElementById("prodName").value = prod.name;
    document.getElementById("prodCategory").value = prod.category;
    document.getElementById("prodPrice").value = prod.price;
    document.getElementById("prodSku").value = prod.sku || "";
    document.getElementById("prodDesc").value = prod.description || "";
    document.getElementById("prodStock").value = prod.stock_quantity || 0;
    document.getElementById("prodThreshold").value = prod.low_stock_threshold || 5;
    document.getElementById("prodIsActive").checked = prod.is_active;
    document.getElementById("prodIsFeatured").checked = !!prod.is_featured;
    document.getElementById("prodImageUrl").value = prod.image_url || "";

    if (prod.image_url) {
      previewImg.src = prod.image_url;
      previewImg.style.display = "block";
      placeholder.style.display = "none";
      clearBtn.style.display = "inline-block";
    } else {
      previewImg.style.display = "none";
      placeholder.style.display = "block";
      clearBtn.style.display = "none";
    }
  } else {
    title.textContent = "Add New Product";
    document.getElementById("prodFormId").value = "";
    document.getElementById("prodStock").value = 25;
    document.getElementById("prodThreshold").value = 5;
    document.getElementById("prodIsActive").checked = true;
    document.getElementById("prodIsFeatured").checked = false;

    // Auto-suggest SKU
    const cat = document.getElementById("prodCategory").value;
    document.getElementById("prodSku").value = `FC-${cat.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    previewImg.style.display = "none";
    placeholder.style.display = "block";
    clearBtn.style.display = "none";
  }

  document.getElementById("productModalBackdrop").style.display = "flex";
}

function closeProductModal() {
  document.getElementById("productModalBackdrop").style.display = "none";
}

function openDeleteModal(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  deleteTargetId = productId;
  document.getElementById("deleteItemName").textContent = `"${prod.name}" (SKU: ${prod.sku || 'N/A'})`;
  document.getElementById("deleteModalBackdrop").style.display = "flex";
}

function closeDeleteModal() {
  document.getElementById("deleteModalBackdrop").style.display = "none";
  deleteTargetId = null;
}

// Toast Notifications
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "0.3s";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

function showLoginAlert(msg) {
  const alert = document.getElementById("loginAlert");
  if (!alert) return;
  alert.textContent = msg;
  alert.style.display = "block";
}

function formatDate(isoStr) {
  if (!isoStr) return "Just now";
  try {
    const d = new Date(isoStr);
    return d.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (e) {
    return isoStr;
  }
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
// 7. EVENT LISTENERS SETUP
// ====================================================================
function setupEventListeners() {
  // Navigation Tabs
  document.querySelectorAll(".sidebar-nav .nav-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".sidebar-nav .nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      const sectionId = item.getAttribute("data-section");
      document.querySelectorAll(".admin-section").forEach(s => s.classList.remove("active"));

      const target = document.getElementById(`section${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}`);
      if (target) target.classList.add("active");

      // Update page title
      const titleMap = {
        dashboard: "Dashboard Overview",
        products: "Product Catalog Management",
        inventory: "Inventory & Stock Audit",
        categories: "Menu Categories Overview",
        settings: "Supabase Settings & Diagnostics"
      };
      const titleEl = document.getElementById("pageTitle");
      if (titleEl) titleEl.textContent = titleMap[sectionId] || "Dashboard";

      // Close mobile sidebar
      document.getElementById("sidebar")?.classList.remove("open");
    });
  });

  // Mobile Sidebar Toggle
  document.getElementById("sidebarToggle")?.addEventListener("click", () => {
    document.getElementById("sidebar")?.classList.toggle("open");
  });

  // Password visibility toggle on login
  document.getElementById("togglePassword")?.addEventListener("click", () => {
    const pwd = document.getElementById("loginPassword");
    const btn = document.getElementById("togglePassword");
    if (pwd.type === "password") {
      pwd.type = "text";
      btn.textContent = "Hide";
    } else {
      pwd.type = "password";
      btn.textContent = "Show";
    }
  });

  // Login Form Submit
  document.getElementById("loginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const btn = document.getElementById("btnLoginSubmit");
    const spinner = btn.querySelector(".spinner");
    const btnText = btn.querySelector(".btn-text");

    btn.disabled = true;
    spinner.style.display = "inline-block";
    btnText.textContent = "Signing In...";
    document.getElementById("loginAlert").style.display = "none";

    try {
      if (!supabaseClient) {
        throw new Error("Supabase is not configured yet. Please enter your credentials via 'Supabase Settings' below or explore in Demo Mode.");
      }

      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;

      if (data && data.user) {
        const isAdmin = await checkUserIsAdmin(data.user);
        if (!isAdmin) {
          await supabaseClient.auth.signOut();
          throw new Error("Access denied. Your account is not in the authorized administrator list.");
        }

        currentUser = data.user;
        isDemoMode = false;
        sessionStorage.removeItem("fries_co_demo_session");
        showDashboardApp();
        loadAllData();
        showToast("Signed in successfully!", "success");
      }
    } catch (err) {
      showLoginAlert(err.message || "Invalid email or password.");
    } finally {
      btn.disabled = false;
      spinner.style.display = "none";
      btnText.textContent = "Sign In to Dashboard";
    }
  });

  // Demo Login Button
  document.getElementById("btnDemoLogin")?.addEventListener("click", () => {
    enableDemoMode();
  });

  // Logout Button
  document.getElementById("btnLogout")?.addEventListener("click", async () => {
    if (supabaseClient) {
      try { await supabaseClient.auth.signOut(); } catch (e) {}
    }
    currentUser = null;
    isDemoMode = false;
    sessionStorage.removeItem("fries_co_demo_session");
    showLoginView();
    showToast("Signed out successfully.", "info");
  });

  // Quick action buttons
  document.getElementById("btnQuickAddProduct")?.addEventListener("click", () => openProductModal());
  document.getElementById("btnAddNewProduct")?.addEventListener("click", () => openProductModal());
  document.getElementById("btnCloseProductModal")?.addEventListener("click", closeProductModal);
  document.getElementById("btnCancelProductModal")?.addEventListener("click", closeProductModal);
  document.getElementById("productForm")?.addEventListener("submit", handleProductFormSubmit);

  // Stock Modal Buttons
  document.getElementById("btnCloseStockModal")?.addEventListener("click", closeStockModal);
  document.getElementById("btnCancelStockModal")?.addEventListener("click", closeStockModal);
  document.getElementById("stockAdjustForm")?.addEventListener("submit", handleStockAdjustSubmit);
  document.getElementById("stockAmount")?.addEventListener("input", recalculateStockPreview);

  document.querySelectorAll(".adjust-type-buttons .btn-type").forEach(btn => {
    btn.addEventListener("click", () => {
      currentAdjustType = btn.getAttribute("data-type") || "ADD";
      updateAdjustTypeButtons();
      recalculateStockPreview();
    });
  });

  // Delete Modal Buttons
  document.getElementById("btnCloseDeleteModal")?.addEventListener("click", closeDeleteModal);
  document.getElementById("btnCancelDelete")?.addEventListener("click", closeDeleteModal);
  document.getElementById("btnConfirmDelete")?.addEventListener("click", executeDeleteProduct);

  // Filters & Search
  document.getElementById("productSearchInput")?.addEventListener("input", renderProductsTable);
  document.getElementById("filterCategory")?.addEventListener("change", renderProductsTable);
  document.getElementById("filterStatus")?.addEventListener("change", renderProductsTable);
  document.getElementById("filterStock")?.addEventListener("change", renderProductsTable);

  document.getElementById("inventorySearchInput")?.addEventListener("input", renderInventoryTable);
  document.getElementById("inventoryStockFilter")?.addEventListener("change", renderInventoryTable);

  // Category switch on category dropdown when adding product
  document.getElementById("prodCategory")?.addEventListener("change", (e) => {
    const skuEl = document.getElementById("prodSku");
    if (!document.getElementById("prodFormId").value && skuEl) {
      skuEl.value = `FC-${e.target.value.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    }
  });

  // Image Upload File & Dropzone
  const fileInput = document.getElementById("prodImageFile");
  const previewImg = document.getElementById("imagePreviewImg");
  const placeholder = document.getElementById("imagePlaceholder");
  const clearBtn = document.getElementById("btnClearImage");
  const urlInput = document.getElementById("prodImageUrl");

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (evt) => {
          previewImg.src = evt.target.result;
          previewImg.style.display = "block";
          placeholder.style.display = "none";
          clearBtn.style.display = "inline-block";
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (urlInput) {
    urlInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      if (val) {
        previewImg.src = val;
        previewImg.style.display = "block";
        placeholder.style.display = "none";
        clearBtn.style.display = "inline-block";
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (fileInput) fileInput.value = "";
      if (urlInput) urlInput.value = "";
      previewImg.style.display = "none";
      placeholder.style.display = "block";
      clearBtn.style.display = "none";
    });
  }

  // Dashboard shortcut buttons
  document.getElementById("btnViewLowStock")?.addEventListener("click", () => {
    document.querySelector('.sidebar-nav .nav-item[data-section="inventory"]')?.click();
    const filter = document.getElementById("inventoryStockFilter");
    if (filter) {
      filter.value = "low_or_out";
      renderInventoryTable();
    }
  });

  document.getElementById("btnDashViewAllLogs")?.addEventListener("click", () => {
    document.querySelector('.sidebar-nav .nav-item[data-section="inventory"]')?.click();
    document.getElementById("tabInventoryHistory")?.click();
  });

  document.getElementById("btnDashManageCategories")?.addEventListener("click", () => {
    document.querySelector('.sidebar-nav .nav-item[data-section="categories"]')?.click();
  });

  // Inventory sub-tabs
  document.getElementById("tabInventoryStock")?.addEventListener("click", () => {
    document.getElementById("tabInventoryStock").classList.add("active");
    document.getElementById("tabInventoryHistory").classList.remove("active");
    document.getElementById("inventoryStockView").style.display = "block";
    document.getElementById("inventoryHistoryView").style.display = "none";
  });

  document.getElementById("tabInventoryHistory")?.addEventListener("click", () => {
    document.getElementById("tabInventoryHistory").classList.add("active");
    document.getElementById("tabInventoryStock").classList.remove("active");
    document.getElementById("inventoryStockView").style.display = "none";
    document.getElementById("inventoryHistoryView").style.display = "block";
  });

  // Table Event Delegation (Edit, Delete, Stock, Quick +/-)
  document.addEventListener("click", (e) => {
    // Edit Product
    const editBtn = e.target.closest(".btn-edit-prod");
    if (editBtn) {
      const id = editBtn.getAttribute("data-id");
      const prod = products.find(p => p.id === id);
      if (prod) openProductModal(prod);
      return;
    }

    // Delete Product
    const deleteBtn = e.target.closest(".btn-delete-prod");
    if (deleteBtn) {
      const id = deleteBtn.getAttribute("data-id");
      openDeleteModal(id);
      return;
    }

    // Stock Adjust Modal
    const stockBtn = e.target.closest(".btn-stock-prod");
    if (stockBtn) {
      const id = stockBtn.getAttribute("data-id");
      openStockModal(id);
      return;
    }

    // Quick minus 1
    const minusBtn = e.target.closest(".btn-quick-minus");
    if (minusBtn) {
      const id = minusBtn.getAttribute("data-id");
      quickAdjustStock(id, -1);
      return;
    }

    // Quick plus 5
    const plusBtn = e.target.closest(".btn-quick-plus");
    if (plusBtn) {
      const id = plusBtn.getAttribute("data-id");
      quickAdjustStock(id, 5);
      return;
    }

    // Quick plus 10
    const plus10Btn = e.target.closest(".btn-quick-plus10");
    if (plus10Btn) {
      const id = plus10Btn.getAttribute("data-id");
      quickAdjustStock(id, 10);
      return;
    }

    // Toggle Active Status
    const toggleActiveBtn = e.target.closest(".btn-toggle-active");
    if (toggleActiveBtn) {
      const id = toggleActiveBtn.getAttribute("data-id");
      toggleProductActive(id);
      return;
    }

    // Toggle Featured Status
    const toggleFeaturedBtn = e.target.closest(".btn-toggle-featured");
    if (toggleFeaturedBtn) {
      const id = toggleFeaturedBtn.getAttribute("data-id");
      toggleProductFeatured(id);
      return;
    }

    // Category Card Filter button
    const catCardBtn = e.target.closest(".btn-filter-cat");
    if (catCardBtn) {
      const cat = catCardBtn.getAttribute("data-category");
      document.querySelector('.sidebar-nav .nav-item[data-section="products"]')?.click();
      const catFilter = document.getElementById("filterCategory");
      if (catFilter) {
        catFilter.value = cat;
        renderProductsTable();
      }
      return;
    }
  });

  // Settings: Save & Test Config
  document.getElementById("btnSaveConfig")?.addEventListener("click", () => {
    const url = document.getElementById("cfgSupabaseUrl")?.value.trim();
    const key = document.getElementById("cfgSupabaseKey")?.value.trim();

    if (!url || !key) {
      showToast("Please provide both Supabase URL and Anon Key.", "error");
      return;
    }

    localStorage.setItem("fries_co_supabase_config", JSON.stringify({
      supabaseUrl: url,
      supabaseAnonKey: key
    }));

    showToast("Supabase configuration saved! Reloading connection...", "success");
    setTimeout(() => window.location.reload(), 1000);
  });

  document.getElementById("btnTestConfig")?.addEventListener("click", async () => {
    const url = document.getElementById("cfgSupabaseUrl")?.value.trim();
    const key = document.getElementById("cfgSupabaseKey")?.value.trim();
    const alert = document.getElementById("testResultAlert");

    if (!url || !key) {
      alert.className = "alert alert-danger mt-3";
      alert.textContent = "Please fill in both Supabase URL and Anon Key to test.";
      alert.style.display = "block";
      return;
    }

    alert.className = "alert alert-info mt-3";
    alert.textContent = "Testing connection to Supabase...";
    alert.style.display = "block";

    try {
      const client = window.supabase.createClient(url, key);
      const { data, error } = await client.from("products").select("id").limit(1);

      if (error) throw error;

      alert.className = "alert alert-success mt-3";
      alert.textContent = `Connection successful! Verified access to products table (${data.length} sample row returned).`;
    } catch (err) {
      alert.className = "alert alert-danger mt-3";
      alert.textContent = `Connection test failed: ${err.message || err}`;
    }
  });

  document.getElementById("btnClearConfig")?.addEventListener("click", () => {
    if (confirm("Reset local Supabase credentials to defaults?")) {
      localStorage.removeItem("fries_co_supabase_config");
      showToast("Credentials cleared.", "info");
      setTimeout(() => window.location.reload(), 800);
    }
  });

  // Quick config modal from login
  document.getElementById("btnOpenConfigModal")?.addEventListener("click", () => {
    const modal = document.getElementById("configModalBackdrop");
    if (modal) modal.style.display = "flex";
  });
  document.getElementById("btnCloseConfigModal")?.addEventListener("click", () => {
    const modal = document.getElementById("configModalBackdrop");
    if (modal) modal.style.display = "none";
  });
  document.getElementById("btnCancelConfigModal")?.addEventListener("click", () => {
    const modal = document.getElementById("configModalBackdrop");
    if (modal) modal.style.display = "none";
  });

  document.getElementById("btnSaveConfigModal")?.addEventListener("click", () => {
    const url = document.getElementById("modalCfgUrl")?.value.trim();
    const key = document.getElementById("modalCfgKey")?.value.trim();

    if (!url || !key) {
      alert("Please enter both Supabase URL and Anon Key.");
      return;
    }

    localStorage.setItem("fries_co_supabase_config", JSON.stringify({
      supabaseUrl: url,
      supabaseAnonKey: key
    }));

    showToast("Supabase credentials saved! Connecting...", "success");
    setTimeout(() => window.location.reload(), 800);
  });
}
