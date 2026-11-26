// Dubai Chicken - Interactive Business Profile & Wholesale Ordering App

// Meat Products Database
const chickenProducts = [
  {
    id: "boneless",
    name: "Chicken Boneless",
    urduName: "چکن بون لیس (سینہ و ران)",
    category: "boneless",
    tag: "Top Wholesale Seller",
    description: "100% pure tender chicken meat trimmed with zero skin, fat, or bone. Available in Handi Cut, BBQ Boti Cut, or Shawarma strips.",
    bestFor: "Chicken Handi, Karahi, Tikka Boti, Shawarma, Nuggets, Chinese Cuisine",
    icon: "fa-drumstick-bite",
    badge: "0% Fat & Bone",
    image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "drumstick",
    name: "Chicken Drumsticks",
    urduName: "چکن ڈرم اسٹکس (لیگ پیس)",
    category: "bbq",
    tag: "High Demand",
    description: "Plump, juicy, and evenly graded drumsticks. Cleaned, thoroughly inspected, and ready for deep fry, roasting, or tandoori marination.",
    bestFor: "Crispy Broast, Fried Chicken, Tandoori Roast, Biryani Pieces",
    icon: "fa-bone",
    badge: "Evenly Graded",
    image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "wings",
    name: "Chicken Wings (Wings & Lollipops)",
    urduName: "چکن ونگز (پر)",
    category: "bbq",
    tag: "Fast Food Favorite",
    description: "Freshly cut party wings (flat + drumette) or lollipop style. High gelatin content guarantees ultra-crispy skin and succulent bite.",
    bestFor: "Buffalo Wings, Honey Mustard Wings, BBQ Hot Wings, Party Platters",
    icon: "fa-feather-alt",
    badge: "Crispy Fry Ready",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "chest",
    name: "Chicken Chest Meat (Breast Fillets)",
    urduName: "چکن سینہ گوشت (بریسٹ فلے)",
    category: "boneless",
    tag: "Lean Protein",
    description: "Whole double breast meat, pure high-protein lean meat. Premium choice for fitness enthusiasts, continental steaks, and zinger patties.",
    bestFor: "Grilled Steaks, Zinger Burgers, Diet Meal Preps, Schnitzels",
    icon: "fa-shield-halved",
    badge: "High Protein",
    image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "liver",
    name: "Fresh Chicken Liver (Kaleji)",
    urduName: "تازہ چکن کلیجی",
    category: "organs",
    tag: "Fresh Daily Slaughter",
    description: "Glossy, deep maroon fresh chicken liver, rich in iron, zinc, and vital vitamins. Carefully separated with zero bile contamination.",
    bestFor: "Tawa Fry Kaleji, Gurda Kaleji Masala, Spicy Dry Roast",
    icon: "fa-heart-pulse",
    badge: "Zero Bile Guarantee",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "gizzard",
    name: "Chicken Gizzard (Pota)",
    urduName: "چکن پوٹا (صاف شدہ)",
    category: "organs",
    tag: "Deep Cleaned",
    description: "Thoroughly peeled, descaled, and hygienic water-rinsed chicken gizzard. Dense, chewy gourmet cut beloved in traditional Pakistani cuisine.",
    bestFor: "Pota Kaleji Mix Gravy, Dhaba Style Masala Pota, Charcoal Skewers",
    icon: "fa-gem",
    badge: "100% Peeled & Clean",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "leg_meat",
    name: "Chicken Leg Meat / Quarters",
    urduName: "چکن لیگ اور ران کا گوشت",
    category: "bbq",
    tag: "Juicy Dark Meat",
    description: "Full chicken legs (thigh + drumstick) or separated thigh fillets. Rich fat marbling ensures meat stays tender and juicy even under high heat.",
    bestFor: "Chicken Tikka Leg, Biryani, Mandi, Karahi, Charcoal BBQ",
    icon: "fa-fire-burner",
    badge: "Juicy & Tender",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "whole_chicken",
    name: "Whole Dressed Chicken (Karahi Cut)",
    urduName: "مکمل مرغی (کڑاہی و بریانی کٹ)",
    category: "whole",
    tag: "Daily Essential",
    description: "Freshly slaughtered live bird, dressed and cut into standard 12-16 pieces or customized for your restaurant's portion control standards.",
    bestFor: "Home Cooking, Dawat Karahi, Chicken Biryani, Roast Chicken",
    icon: "fa-utensils",
    badge: "Custom 12-16 Cuts",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "qeema",
    name: "Fresh Chicken Mince (Qeema)",
    urduName: "تازہ چکن قیمہ (مشینی و ہاتھ کا)",
    category: "boneless",
    tag: "Pure Meat Mince",
    description: "Prepared from freshly trimmed breast and thigh meat on the spot. Machine fine minced or coarse minced according to your recipe requirements.",
    bestFor: "Seekh Kebabs, Chicken Samosas, Koftay, Burgers, Qeema Karahi",
    icon: "fa-mortar-pestle",
    badge: "Zero Water / Pure Cut",
    image: "https://images.unsplash.com/photo-1628268909376-e8c44bb3065f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "soup_bones",
    name: "Chicken Soup Bones & Neck (Haddi)",
    urduName: "چکن ہڈی و گردن (سوپ کٹ)",
    category: "whole",
    tag: "Budget & Nutrition",
    description: "Fresh chicken backbones, wing joints, and necks. Loaded with natural collagen, marrow, and minerals for rich broth and healthy stock.",
    bestFor: "Winter Yakhni, Chicken Corn Soup, Broth Base for Pulao & Gravies",
    icon: "fa-bowl-rice",
    badge: "Rich Collagen",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"
  }
];

// Delivery Locations in Karachi
const deliveryAreas = [
  { name: "Kashmir Colony (Sector A, B, C)", estTime: "15 - 25 mins", minOrder: "2+ KG", freeDelivery: "Express Sector Dispatch" },
  { name: "Mehmoodabad & Chanesar Goth", estTime: "20 - 30 mins", minOrder: "3+ KG", freeDelivery: "Fast Rider Delivery" },
  { name: "Akhtar Colony & Azam Basti", estTime: "20 - 35 mins", minOrder: "3+ KG", freeDelivery: "Fast Rider Delivery" },
  { name: "DHA (Defence Phases 1 to 8)", estTime: "30 - 45 mins", minOrder: "5+ KG", freeDelivery: "Chilled Thermal Dispatch" },
  { name: "Clifton (Blocks 1 to 9 & Sea View)", estTime: "35 - 50 mins", minOrder: "5+ KG", freeDelivery: "Chilled Thermal Dispatch" },
  { name: "PECHS (Blocks 2, 3, 6 & Tariq Road)", estTime: "25 - 40 mins", minOrder: "4+ KG", freeDelivery: "Chilled Thermal Dispatch" },
  { name: "Manzoor Colony & Baloch Colony", estTime: "20 - 30 mins", minOrder: "3+ KG", freeDelivery: "Fast Rider Delivery" },
  { name: "Korangi Industrial Area (Commercial Bulk)", estTime: "35 - 55 mins", minOrder: "10+ KG (Bulk)", freeDelivery: "Free Wholesale Dispatch" },
  { name: "Shahrah-e-Faisal / Nursery / SMCHS", estTime: "25 - 40 mins", minOrder: "5+ KG", freeDelivery: "Chilled Thermal Dispatch" },
  { name: "Other Karachi Areas (Hotels & Caterers)", estTime: "Scheduled Morning Van", minOrder: "20+ KG Wholesale", freeDelivery: "Included in Wholesale" }
];

// Order State
let orderItems = {};

// DOM Elements & Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderProductCards('all');
  initCategoryFilters();
  initCalculator();
  initDeliveryAreaSearch();
  initMobileMenu();
  setupModalHandlers();
});

// Render Product Grid
function renderProductCards(filterCategory = 'all') {
  const container = document.getElementById('productsGrid');
  if (!container) return;

  const filtered = filterCategory === 'all' 
    ? chickenProducts 
    : chickenProducts.filter(p => p.category === filterCategory);

  container.innerHTML = filtered.map(product => {
    return `
      <div class="gradient-border-card overflow-hidden group flex flex-col justify-between p-4 bg-[#141721] hover:shadow-2xl hover:shadow-red-950/40 transition-all duration-300">
        <div>
          <!-- Image and Badges -->
          <div class="relative h-48 rounded-xl overflow-hidden mb-4 bg-slate-900">
            <img 
              src="${product.image}" 
              alt="${product.name}" 
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onerror="this.src='https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80'"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0e1017] via-transparent to-black/30"></div>
            
            <span class="absolute top-3 left-3 bg-red-600/90 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-lg border border-red-400/40">
              <i class="fa-solid ${product.icon} mr-1 text-amber-300"></i> ${product.tag}
            </span>

            <span class="absolute top-3 right-3 bg-amber-500/90 text-black text-xs font-extrabold px-2 py-0.5 rounded shadow">
              ${product.badge}
            </span>

            <div class="absolute bottom-2 left-3 right-3 flex items-end justify-between">
              <span class="font-urdu text-amber-300 text-lg font-bold drop-shadow">${product.urduName}</span>
            </div>
          </div>

          <!-- Title & Description -->
          <h3 class="text-xl font-bold text-white mb-1 group-hover:text-amber-400 transition-colors">
            ${product.name}
          </h3>
          <p class="text-slate-400 text-xs leading-relaxed mb-3 line-clamp-2">
            ${product.description}
          </p>

          <!-- Culinary Usage Tag -->
          <div class="mb-4 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
            <span class="text-[11px] font-semibold text-amber-400 uppercase tracking-wider block mb-0.5">
              <i class="fa-solid fa-utensils text-red-500 mr-1"></i> Best Cuts For:
            </span>
            <span class="text-xs text-slate-300 font-medium">${product.bestFor}</span>
          </div>
        </div>

        <div>
          <!-- Supply Status Block -->
          <div class="flex items-center justify-between py-2 border-t border-slate-800/80 mb-3">
            <div>
              <span class="text-[11px] text-slate-400 block">Availability</span>
              <span class="text-xs font-extrabold text-emerald-400 flex items-center gap-1">
                <i class="fa-solid fa-circle-check"></i> Daily Fresh Stock
              </span>
            </div>
            <div class="text-right">
              <span class="text-[11px] text-amber-400 font-medium block">Supply Options</span>
              <span class="text-xs font-extrabold text-white">Wholesale & Retail</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="grid grid-cols-2 gap-2">
            <button 
              onclick="openProductModal('${product.id}')"
              class="px-3 py-2 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-500 transition-colors flex items-center justify-center gap-1.5"
            >
              <i class="fa-solid fa-circle-info text-amber-400"></i> Cut Details
            </button>
            <button 
              onclick="addProductToCalculator('${product.id}')"
              class="px-3 py-2 text-xs font-bold rounded-lg bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-1.5"
            >
              <i class="fa-solid fa-plus text-amber-300"></i> Add to Order
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Category Filter Tabs
function initCategoryFilters() {
  const buttons = document.querySelectorAll('.category-filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => {
        b.classList.remove('bg-red-600', 'text-white', 'shadow-lg', 'shadow-red-600/40');
        b.classList.add('bg-slate-800/80', 'text-slate-300');
      });
      btn.classList.add('bg-red-600', 'text-white', 'shadow-lg', 'shadow-red-600/40');
      btn.classList.remove('bg-slate-800/80', 'text-slate-300');
      
      const category = btn.getAttribute('data-category');
      renderProductCards(category);
    });
  });
}

// Wholesale & Order Builder
function initCalculator() {
  const select = document.getElementById('calcProductSelect');
  if (!select) return;

  select.innerHTML = '<option value="">-- Choose Chicken Meat Cut --</option>' + 
    chickenProducts.map(p => `<option value="${p.id}">${p.name} (${p.urduName})</option>`).join('');

  // Default initial selection for demonstration
  orderItems = {
    boneless: 5,
    drumstick: 3
  };
  renderOrderSummary();

  const addBtn = document.getElementById('calcAddBtn');
  const qtyInput = document.getElementById('calcQtyInput');

  if (addBtn && qtyInput && select) {
    addBtn.addEventListener('click', () => {
      const prodId = select.value;
      const qty = parseFloat(qtyInput.value);

      if (!prodId) {
        showToast("Please choose a chicken meat cut first!", "warning");
        return;
      }
      if (isNaN(qty) || qty <= 0) {
        showToast("Please enter a valid quantity in KG (e.g. 5)", "warning");
        return;
      }

      orderItems[prodId] = (orderItems[prodId] || 0) + qty;
      renderOrderSummary();
      showToast(`Added ${qty} KG of ${getProductName(prodId)}!`, "success");
      qtyInput.value = "5";
    });
  }
}

function addProductToCalculator(productId) {
  orderItems[productId] = (orderItems[productId] || 0) + 5;
  renderOrderSummary();
  showToast(`Added 5 KG ${getProductName(productId)} to order!`, "success");
  
  // Scroll softly to order builder
  const calcSection = document.getElementById('wholesaleCalculator');
  if (calcSection) {
    calcSection.scrollIntoView({ behavior: 'smooth' });
  }
}

function getProductName(id) {
  const p = chickenProducts.find(x => x.id === id);
  return p ? p.name : id;
}

function updateItemQty(prodId, newQty) {
  const qty = parseFloat(newQty);
  if (isNaN(qty) || qty <= 0) {
    delete orderItems[prodId];
  } else {
    orderItems[prodId] = qty;
  }
  renderOrderSummary();
}

function removeItemFromCalc(prodId) {
  delete orderItems[prodId];
  renderOrderSummary();
}

function renderOrderSummary() {
  const container = document.getElementById('calcOrderItemsList');
  const totalWeightEl = document.getElementById('calcTotalWeight');
  const tierBadgeEl = document.getElementById('calcTierBadge');

  if (!container) return;

  const itemKeys = Object.keys(orderItems);
  if (itemKeys.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500">
        <i class="fa-solid fa-basket-shopping text-3xl mb-2 text-slate-600"></i>
        <p class="text-sm">Your order list is currently empty.</p>
        <p class="text-xs text-slate-600 mt-1">Select meat cuts above and set KG quantity to build your order.</p>
      </div>
    `;
    if (totalWeightEl) totalWeightEl.textContent = '0 KG';
    if (tierBadgeEl) tierBadgeEl.textContent = 'Standard';
    return;
  }

  let totalWeight = 0;

  let html = `<div class="space-y-2.5 max-h-60 overflow-y-auto pr-1">`;
  itemKeys.forEach(key => {
    const prod = chickenProducts.find(p => p.id === key);
    if (!prod) return;

    const qty = orderItems[key];
    totalWeight += qty;

    html += `
      <div class="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/90 border border-slate-800">
        <div class="flex-1">
          <div class="font-bold text-white text-sm flex items-center gap-2 flex-wrap">
            ${prod.name}
            <span class="text-xs text-amber-400 font-urdu">${prod.urduName}</span>
          </div>
          <div class="text-xs text-slate-400">
            Selected Quantity: <span class="font-semibold text-slate-200">${qty} KG</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <input 
            type="number" 
            min="1" 
            step="0.5" 
            value="${qty}" 
            onchange="updateItemQty('${key}', this.value)"
            class="w-16 px-2 py-1 text-center bg-slate-800 text-white border border-slate-700 rounded text-xs focus:ring-1 focus:ring-red-500 outline-none"
          />
          <span class="text-xs text-slate-400 font-semibold">KG</span>
          <button 
            onclick="removeItemFromCalc('${key}')" 
            class="text-red-400 hover:text-red-300 p-1 text-xs" 
            title="Remove item"
          >
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  });
  html += `</div>`;
  container.innerHTML = html;

  let tierLabel = "Retail Order (< 10 KG)";
  if (totalWeight >= 100) {
    tierLabel = "Commercial Contract (100+ KG)";
  } else if (totalWeight >= 30) {
    tierLabel = "Restaurant & Catering (30+ KG)";
  } else if (totalWeight >= 10) {
    tierLabel = "Standard Wholesale (10+ KG)";
  }

  if (totalWeightEl) totalWeightEl.textContent = `${totalWeight.toFixed(1)} KG`;
  if (tierBadgeEl) tierBadgeEl.textContent = tierLabel;
}

// Send Order to WhatsApp Function
function sendOrderToWhatsApp(recipientNumber = '923126098241') {
  const itemKeys = Object.keys(orderItems);
  if (itemKeys.length === 0) {
    showToast("Please add at least one chicken meat item to your order list!", "warning");
    return;
  }

  const customerName = document.getElementById('calcCustomerName')?.value.trim() || 'Valued Customer';
  const customerPhone = document.getElementById('calcCustomerPhone')?.value.trim() || 'Not specified';
  const customerLocation = document.getElementById('calcCustomerArea')?.value.trim() || 'Kashmir Colony / Karachi';
  const customNotes = document.getElementById('calcCuttingInstructions')?.value.trim() || 'Standard Fresh Cut';

  let itemsSummary = '';
  let totalWeight = 0;

  itemKeys.forEach(k => {
    const prod = chickenProducts.find(p => p.id === k);
    if (prod) {
      const qty = orderItems[k];
      totalWeight += qty;
      itemsSummary += `▫️ *${prod.name}* (${prod.urduName}): ${qty} KG\n`;
    }
  });

  const message = `السلام علیکم! Dubai Chicken Meat Supplier
-----------------------------------------
*NEW ORDER / INQUIRY*
👤 *Customer Name:* ${customerName}
📞 *Phone:* ${customerPhone}
📍 *Delivery / Pickup Location:* ${customerLocation}
🔪 *Cutting Instructions:* ${customNotes}
-----------------------------------------
*ORDER ITEMS:*
${itemsSummary}
⚖️ *Total Weight:* ${totalWeight.toFixed(1)} KG
🚚 *Delivery Request:* Shop No. 448, Kashmir Colony / Express Delivery
-----------------------------------------
معیار بھی، پورا تول بھی!
Please confirm today's fresh availability & delivery time.`;

  const encodedUrl = `https://wa.me/${recipientNumber}?text=${encodeURIComponent(message)}`;
  window.open(encodedUrl, '_blank');
}

// Product Detail Modal
function openProductModal(productId) {
  const product = chickenProducts.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const title = document.getElementById('modalProductTitle');
  const urdu = document.getElementById('modalProductUrdu');
  const desc = document.getElementById('modalProductDesc');
  const img = document.getElementById('modalProductImg');
  const bestFor = document.getElementById('modalProductBestFor');
  const retailInfo = document.getElementById('modalProductRetail');
  const wholesaleInfo = document.getElementById('modalProductWholesale');
  const badge = document.getElementById('modalProductBadge');
  const addBtn = document.getElementById('modalAddCalcBtn');

  if (title) title.textContent = product.name;
  if (urdu) urdu.textContent = product.urduName;
  if (desc) desc.textContent = product.description;
  if (img) img.src = product.image;
  if (bestFor) bestFor.textContent = product.bestFor;
  if (retailInfo) retailInfo.textContent = "Daily Fresh Stock";
  if (wholesaleInfo) wholesaleInfo.textContent = "Wholesale & Retail (10kg+ Bulk)";
  if (badge) badge.textContent = product.badge;

  if (addBtn) {
    addBtn.onclick = () => {
      addProductToCalculator(product.id);
      closeProductModal();
    };
  }

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function setupModalHandlers() {
  const modal = document.getElementById('productDetailModal');
  if (!modal) return;

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeProductModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
    }
  });
}

// Delivery Area Search & List
function initDeliveryAreaSearch() {
  const container = document.getElementById('deliveryAreasList');
  const searchInput = document.getElementById('areaSearchInput');

  function renderAreas(list) {
    if (!container) return;
    if (list.length === 0) {
      container.innerHTML = `<div class="p-4 text-center text-slate-400">No matching location found. We also deliver across all of Karachi! Call 0312-6098241 for custom routing.</div>`;
      return;
    }
    container.innerHTML = list.map(area => `
      <div class="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-red-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-red-600/20 text-red-500 flex items-center justify-center font-bold text-sm">
            <i class="fa-solid fa-motorcycle"></i>
          </div>
          <div>
            <h4 class="text-white font-bold text-sm">${area.name}</h4>
            <span class="text-xs text-slate-400"><i class="fa-regular fa-clock text-amber-400 mr-1"></i> Delivery time: <strong class="text-slate-200">${area.estTime}</strong></span>
          </div>
        </div>
        <div class="text-left sm:text-right text-xs">
          <span class="text-slate-400 block">Min. Order: <strong class="text-white">${area.minOrder}</strong></span>
          <span class="text-emerald-400 font-semibold">${area.freeDelivery}</span>
        </div>
      </div>
    `).join('');
  }

  renderAreas(deliveryAreas);

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const filtered = deliveryAreas.filter(a => a.name.toLowerCase().includes(q));
      renderAreas(filtered);
    });
  }
}

// Mobile Menu Navigation
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const menu = document.getElementById('mobileMenuDropdown');

  if (toggleBtn && menu) {
    toggleBtn.addEventListener('click', () => {
      menu.classList.toggle('hidden');
    });

    const links = menu.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.add('hidden');
      });
    });
  }
}

// Quick Contact Form Submit Handler
function handleContactForm(e) {
  e.preventDefault();
  const name = document.getElementById('contactName')?.value || '';
  const phone = document.getElementById('contactPhone')?.value || '';
  const businessType = document.getElementById('contactType')?.value || 'Retail / Household';
  const msg = document.getElementById('contactMessage')?.value || '';

  const whatsappText = `*Dubai Chicken Inquiry*\nName: ${name}\nPhone: ${phone}\nClient Type: ${businessType}\nMessage: ${msg}\nLocation: Kashmir Colony Karachi`;
  const url = `https://wa.me/923126098241?text=${encodeURIComponent(whatsappText)}`;
  
  window.open(url, '_blank');
  showToast("Inquiry generated! Redirecting to WhatsApp...", "success");
}

// Toast Notification
function showToast(message, type = 'info') {
  let toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toastContainer';
    toastContainer.className = 'fixed top-5 right-5 z-50 space-y-2 pointer-events-none';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-emerald-600 border-emerald-400',
    warning: 'bg-amber-600 border-amber-400',
    info: 'bg-blue-600 border-blue-400'
  };

  toast.className = `px-4 py-3 rounded-xl text-white text-sm font-semibold shadow-2xl border ${bgColors[type] || bgColors.info} pointer-events-auto flex items-center gap-2 transform transition-all duration-300 translate-y-2 opacity-0`;
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  }, 10);

  // Remove after 3.5 seconds
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}
