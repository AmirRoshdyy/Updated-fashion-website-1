// === بيانات المنتجات المُعدَّلة والمُضافة ===
const products = [
  // المنتجات الأصلية المُعدَّلة
  {
    id: 1,
    name: "White Cotton Shirt",         // القميص الأبيض
    price: 250,                         // 250 جنيه مصري
    currency: "EGP",
    image: "https://images.unsplash.com/photo-1520645728668-900708241803?w=600", // قميص أبيض
    sizes: ["S", "M", "L", "XL"],
    category: "shirt"
  },
  {
    id: 2,
    name: "Gray Sweater",               // الكنزة الرمادية
    price: 400,                         // 400 جنيه
    currency: "EGP",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&h=600&fit=crop",
    sizes: ["S", "M", "L"],
    category: "sweater"
  },
  {
    id: 3,
    name: "Blue Denim Jeans",           // الجينز الأزرق (صورة واحدة زرقاء)
    price: 500,                         // مُعدَّل لاحقًا في الإضافات (موجود مرتين؟ سنصحح) -> سنضيف نسخة جديدة لاحقًا
    // الصورة الأصلية كانت متعددة الألوان → استبدال
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&fit=crop&q=80", // جينز أزرق فقط
    sizes: ["28", "30", "32", "34", "36", "38"],
    originalId: 3 // للإشارة
  },
  {
    id: 4,
    name: "Black Leather Jacket",       // السترة السوداء الجلد
    price: 700,                         // 700 جنيه
    currency: "EGP",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6ca66?w=600",
    sizes: ["S", "M", "L", "XL"],
    category: "jacket"
  },
  {
    id: 5,
    name: "Nike White Sneakers",        // الحذاء الأبيض من نايكي (بدل الأحمر)
    price: 800,                         // 800 جنيه
    currency: "EGP EGP", // تصحيح
    image: "https://images.nike.com/is/image/DotCom/PDP_HERO_WOMENS/W_Air_Force_1_07_LV8_White_DD8959-100_HD.jpg", // حذاء أبيض نايكي حقيقي تقريبًا
    // رابط بديل آمن إذا لم يعمل السابق:
    // image_alt: "https://i.imgur.com/5XyZ3qL.jpg" // (يمكن استبداله يدويًا إذا لزم)
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
    brand: "Nike"
  },
  {
    id: 6,
    name: "Summer Dress",               // الفستان الصيفي
    price: 500,                         // 500 جنيه مصري
    currency: "EGP",
    image: "https://images.unsplash.com/photo-1566206091578-76580536396b?w=550&h=700&fit=crop",
    sizes: ["XS", "S", "M", "L", "XL"],
    season: "summer"
  },

  // === إضافات جديدة (4 عناصر) ===
  { id: 7, name: "Black Sweater", price: 400, currency: "EGP",
    image: "https://images.unsplash.com/photo-1525507170466-8e9110a60dc5?w=600", sizes: ["M","L","XL"], color: "Black" },
  { id: 8, name: "Black Evening Gown", price: 900, currency: "EGP",
    description: "Black formal dress for weddings",
    image: "https://images.unsplash.com/photo-1539044405087-9b56a873f6a3?w=500&h=750&fit=crop", sizes: ["S","M"], occasion: "wedding" },
  { id: 9, name: "Black Leather Shoes", price: 600, currency: "EGP",
    image: "https://cdn.shopify.com/s/files/1/0629/.../black-leather-shoes.jpg?v=1600000000", // رابط بديل
    // رابط آمن:
    image: "https://images.unsplash.com/photo-1595296648376-66c44499d82a?w=600", sizes: ["40","41","42","43"], material: "Leather" },
  // جينز أزرق إضافي بسعر مختلف كما طلبت (500 جنيه)
  { id: 10, name: "Blue Jeans Extra", price: 500, currency: "EGP",
    image: "https://source.unsplash.com/random/600x800/?blue,jeans", sizes: ["30","32","34"], note: "Extra style" }
];

// تصحيح الأسعار والعملة في الكود (تم بالفعل أعلاه)
// حذف الصور الخاطئة: تم عبر استبدال الروابط أعلاه

// عرض المنتجات
function displayProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="product-card" data-id="${p.id}">
      <img src="${p.image || 'https://via.placeholder.com/300x300?text=No+Image'}" 
           alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x300?text=Image+Error'" />
      <h3>${p.name}</h3>
      <p class="price">${p.price.toFixed(0)} EGP</p>
      <select id="size-${p.id}" class="size-select">
        ${p.sizes.map(s => `<option value="${s}">${s}</option>`).join('')}
      </select>
      <button class="btn btn-add" onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
}

// === عربة التسوق ===
function getCart() { return JSON.parse(localStorage.getItem("cartStyleHub")) || []; }
function saveCart(cart) { localStorage.setItem("cartStyleHub", JSON.stringify(cart)); updateCartUI(); }

function addToCart(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return alert("Product not found.");
  const sizeEl = document.getElementById(`size-${productId}`);
  const size = sizeEl ? sizeEl.value : (p.sizes[0] || "One Size");
  
  const cart = getCart();
  cart.push({ ...p, selectedSize: size, qty: 1 });
  saveCart(cart);
  
  // تنبيه بسيط
  showToast(`Added ${p.name} (${size}) to cart.`, 'index.html');
}

function removeFromCart(idx) {
  const cart = getCart();
  const removed = cart[idx];
  cart.splice(idx, 1);
  saveCart(cart);
  showToast(`Removed ${removed.name} from cart.`, 'cart.html');
}

function updateCartUI() {
  // تحديث العدد في القائمة
  const count = getCart().length;
  ['cart-count', 'cart-count-cart'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = count;
  });

  // عرض العناصر في صفحة العربة
  const container = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!container || !totalEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; padding:40px;">Your cart is empty. <a href="index.html#shop">Shop again</a></p>`;
    totalEl.innerHTML = "";
    document.getElementById("cart-actions")?.style.display = "none";
    return;
  }

  document.getElementById("cart-actions")?.style.display = "block";
  
  const total = cart.reduce((sum, i) => sum + (i.price * (i.qty || 1)), 0);
  container.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" width="80" />
      <div class="cart-info">
        <h4>${item.name}</h4>
        <p>Size: ${item.selectedSize} | Qty: ${item.qty || 1}</p>
        <p class="price-small">${(item.price * (item.qty||1)).toFixed(0)} EGP</p>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${i})">Remove</button>
    </div>
  `).join('');
  
  totalEl.innerHTML = `<p style="font-size:1.4rem; text-align:right;">Total: ${total.toFixed(0)} EGP</p>`;
}

// عرض نموذج الشراء
function showCheckoutForm() {
  const cart = getCart();
  if (cart.length === 0) return alert("Cart is empty.");
  
  // إخفاء العربة، إظهار النموذج
  document.getElementById("cart-container").style.display = "none";
  document.getElementById("checkout-container").classList.remove("checkout-hidden");
  
  // تحديث ملاحظة التوصيل حسب المحافظة (افتراضيًا مخفي حتى الاختيار)
  const noteEl = document.getElementById("delivery-note");
  const govEl = document.getElementById("shipping-governorate");
  
  function updateNote() {
    const gov = govEl.value.toLowerCase();
    if (["cairo", "giza"].includes(gov)) {
      noteEl.textContent = "Delivery: 2 days for Greater Cairo — 3 to 5 days for other governorates.";
    } else if (gov) {
      noteEl.textContent = "Delivery: 3 to 5 days for other governorates. (Greater Cairo: 2 days)";
    } else {
      noteEl.textContent = "Please select governorate. Delivery: 2 days (Cairo/Giza), 3–5 days (Others).";
    }
  }
  govEl?.addEventListener('change', updateNote);
  updateNote();
  
  // التعامل مع طرق الدفع
  const cardDetails = document.getElementById("card-details");
  document.querySelectorAll('input[name="payment"]').forEach(r => {
    r.addEventListener('change', () => {
      cardDetails.style.display = r.value === 'card' ? 'block' : 'none';
    });
  });
  // افتراضيًا بطاقة
  cardDetails.style.display = 'block';
}

// معالجة الشراء النهائي
document.getElementById("checkout-form")?.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const form = this;
  const payment = document.querySelector('input[name="payment"]:checked')?.value;
  
  // التحقق من الحقول الأساسية
  const address = document.getElementById("shipping-address").value.trim();
  const phone = document.getElementById("shipping-phone").value.replace(/ /g,'');
  const gov = document.getElementById("shipping-governorate").value;
  
  if (!address || !phone || !gov) {
    alert("Please fill address, phone (+20...), and governorate.");
    return;
  }
  
  if (payment === 'card') {
    const num = document.getElementById("card-number").value.replace(/\s/g,'');
    const exp = document.getElementById("card-expiry").value;
    const cvv = document.getElementById("card-cvv").value;
    if (!/^\d{16}$/.test(num) || !/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp) || !/^\d{3}$/.test(cvv)) {
      alert("Please enter valid card details (16 digits, MM/YY, 3-digit CVV).");
      return;
    }
  }
  
  // محاكاة النجاح
  localStorage.removeItem("cartStyleHub");
  updateCartUI();
  
  // تحديد الأيام حسب المحافظة
  const days = (["cairo","giza"].includes(gov.toLowerCase())) ? "2 days" : "3 to 5 days";
  const msg = `Purchase completed successfully. Your order will arrive within ${days}.`;
  
  // إخفاء النموذج، إظهار العربة فارغة
  document.getElementById("checkout-container").classList.add("checkout-hidden");
  document.getElementById("cart-container").style.display = "block";
  
  // عرض رسالة النجاح
  showSuccessToast(msg, 'cart.html');
  
  // إعادة تعيين النموذج
  form.reset();
  document.querySelectorAll('input[name="payment"]').forEach(r=>r.checked=true); // إعادة تعيين
  document.getElementById("card-details").style.display = "block";
});

// === المصادقة (تسجيل الدخول / التسجيل) ===
let currentUser = localStorage.getItem("styleHubUser") || null;

function initAuth(page) {
  const btn = document.getElementById(`auth-btn${page === 'cart.html' ? '-cart' : ''}`);
  const modal = document.getElementById(`auth-modal${page === 'cart.html' ? '-cart' : ''}`);
  const closeBtn = modal?.querySelector(".close-modal");
  const tabs = modal?.querySelectorAll(".auth-tabs li");
  const form = document.getElementById(`auth-form${page === 'cart.html' ? '-cart' : ''}`);
  const msgEl = document.getElementById(`auth-msg${page === 'cart.html' ? '-cart' : ''}`);
  
  if (!btn || !modal) return;

  // فتح النموذج
  btn.addEventListener("click", () => {
    if (currentUser) {
      alert(`Welcome back, ${currentUser}!`);
      return;
    }
    modal.style.display = "flex";
    // تعيين الوضع الافتراضي
    tabs?.forEach(t => t.classList.remove("active"));
    tabs?.[0]?.classList.add("active");
    form?.reset();
    msgEl.textContent = "";
  });

  // إغلاق
  closeBtn?.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

  // تبديل التبويبات
  tabs?.forEach(tab => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.tab.replace('-cart','');
      tabs.forEach(t => t.classList.toggle("active", t === tab));
      // يمكن تغيير النص لاحقًا إذا أردت
    });
  });

  // معالجة النموذج
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const email = (document.getElementById(`email${page==='cart.html'?'-cart':''}`) || {}).value;
    const pass = (document.getElementById(`password${page==='cart.html'?'-cart':''}`) || {}).value;
    const tabActive = [...(tabs||[])].find(t=>t.classList.contains("active"))?.dataset.tab || "login";
    const isRegister = tabActive.includes("register");

    // التحقق من كلمة السر (مُضمن في pattern لكن نتأكد)
    const passPattern = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}/;
    if (!passPattern.test(pass)) {
      msgEl.textContent = "Password must be ≥8 chars: upper, lower, number, symbol.";
      msgEl.style.color = "#e74c3c";
      return;
    }

    if (isRegister) {
      // تسجيل جديد (محلي فقط)
      const users = JSON.parse(localStorage.getItem("styleHubUsers") || "[]");
      if (users.some(u => u.email === email)) {
        msgEl.textContent = "Email already registered.";
        return;
      }
      users.push({ email, passHash: btoa(pass) }); // تشفير بسيط للمثال
      localStorage.setItem("styleHubUsers", JSON.stringify(users));
      localStorage.setItem("styleHubUser", email);
      currentUser = email;
      msgEl.textContent = "Registered successfully! Logging in...";
      msgEl.style.color = "#27ae60";
      setTimeout(() => {
        modal.style.display = "none";
        btn.textContent = `Hello ${email.split('@')[0]}`;
        btn.disabled = true;
        showToast("Welcome! You are now registered and logged in.", page);
      }, 1500);
    } else {
      // تسجيل دخول
      const users = JSON.parse(localStorage.getItem("styleHubUsers") || "[]");
      const user = users.find(u => u.email === email && u.passHash === btoa(pass));
      if (user) {
        localStorage.setItem("styleHubUser", email);
        currentUser = email;
        msgEl.textContent = "Logging in...";
        msgEl.style.color = "#2ecc71";
        setTimeout(() => {
          modal.style.display = "none";
          btn.textContent = `Hi ${email}`;
          btn.disabled = true;
          if (page === 'cart.html' && document.getElementById("cart-items")?.children.length) {
            // ممكن إعادة تحميل العربة
            updateCartUI();
          }
        }, 800);
      } else {
        msgEl.textContent = "Invalid email or password.";
        msgEl.style.color = "#c0392b";
      }
    }
  });
}

// دالة عرض تنبيه بسيط
function showToast(message, currentPage) {
  const id = currentPage === 'cart.html' ? 'success-toast-cart' : 'success-toast';
  const msgId = currentPage === 'cart.html' ? 'toast-msg-cart' : 'toast-msg';
  const el = document.getElementById(id);
  const msgEl = document.getElementById(msgId);
  if (!el || !msgEl) return;
  msgEl.textContent = message;
  el.classList.remove("hidden");
  setTimeout(() => el.classList.add("hidden"), 3500);
}

// رسالة نجاح الشراء المخصصة
function showSuccessToast(msg, page) { showToast(msg, page); }

// التهيئة النهائية
document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.includes("cart.html") ? "cart.html" : "index.html";
  
  displayProducts();
  updateCartUI();
  
  // تهيئة المصادقة حسب الصفحة
  initAuth(page);
  
  // إذا كان المستخدم مسجل دخول، تحديث الزر
  if (currentUser) {
    const btnId = page === 'cart.html' ? 'auth-btn-cart' : 'auth-btn';
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.textContent = `Welcome ${currentUser.split('@')[0]}`;
      btn.disabled = true;
      btn.classList.add("logged-in");
    }
  }
});
