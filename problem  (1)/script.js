// Wisdom Collections demo store. Cart data is saved in this browser using localStorage.
const products = [ {
    id: 1,
    name: "Classic Study Notebook",
    category: "Paper",
    price: 3500,
    icon: "📓",
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=700",
    description: "A simple, sturdy notebook for notes, plans and everyday ideas."
},
{
    id: 2,
    name: "Smooth Gel Pen Set",
    category: "Writing",
    price: 2800,
    icon: "🖊️",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=700",
    description: "Smooth-writing pens for school, work and journaling."
},
{
    id: 3,
    name: "Colour Pencil Pack",
    category: "Art",
    price: 4200,
    icon: "🖍️",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700",
    description: "Bright colours for drawing, colouring and creative projects."
},
{
    id: 4,
    name: "Sticky Notes Pack",
    category: "Paper",
    price: 1800,
    icon: "🗒️",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=700",
    description: "Keep reminders and important ideas close at hand."
},
{
    id: 5,
    name: "Desk Organiser",
    category: "Accessories",
    price: 6500,
    icon: "🗃️",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=700",
    description: "Keep your everyday stationery neat and easy to reach."
},
{
    id: 6,
    name: "HB Pencil Bundle",
    category: "Writing",
    price: 1500,
    icon: "✏️",
    image: "hb-pencil.jpg",
    description: "Reliable pencils for writing, sketching and practice."
},
{
    id: 7,
    name: "Watercolour Set",
    category: "Art",
    price: 7500,
    icon: "🎨",
    image: "watercolor.jpg",
    description: "A colourful starter set for painting and exploring art."
},
{
    id: 8,
    name: "Weekly Planner",
    category: "Paper",
    price: 5000,
    icon: "📔",
    image: "planner.jpg",
    description: "Plan your tasks, goals and weekly priorities."
},
{
    id: 9,
    name: "Hardcover Journal",
    category: "Paper",
    price: 6200,
    icon: "📒",
    image: "journal.jpg",
    description: "A lovely journal for thoughts, notes and ideas."
},
{
    id: 10,
    name: "Fountain Pen",
    category: "Writing",
    price: 8500,
    icon: "🖋️",
    image: "fountain-pen.jpg",
    description: "A classic pen for neat and comfortable writing."
},
{
    id: 11,
    name: "Geometry Set",
    category: "Writing",
    price: 3200,
    icon: "📐",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=700",
    description: "Useful tools for classroom maths and geometry."
},
{
    id: 12,
    name: "School Backpack",
    category: "Accessories",
    price: 14500,
    icon: "🎒",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    description: "A practical bag for books and everyday essentials."
},
{
    id: 13,
    name: "Acrylic Paint Set",
    category: "Art",
    price: 9800,
    icon: "🖌️",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700",
    description: "Explore colour with this creative paint set."
},
{
    id: 14,
    name: "Office File Folder",
    category: "Accessories",
    price: 2300,
    icon: "📁",
    image: "office-file.jpg",
    description: "Keep documents together and organised."
},
{
    id: 15,
    name: "Eraser & Sharpener Set",
    category: "Writing",
    price: 1200,
    icon: "✏️",
    image: "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?w=700",
    description: "Everyday essentials for neat schoolwork."
},
{
    id: 16,
    name: "Sketch Pad",
    category: "Art",
    price: 4800,
    icon: "🎨",
    image: "sketch-pad.jpg",
    description: "A blank space for sketches and new ideas."
},
{
    id: 17,
    name: "Office Scissors",
    category: "Accessories",
    price: 1800,
    icon: "✂️",
    image: "scissors.jpg",
    description: "Sharp, comfortable scissors for school, office and craft projects."
},
{
    id: 18,
    name: "Document Folder",
    category: "Accessories",
    price: 2000,
    icon: "📂",
    image: "folder.jpg",
    description: "A handy folder for keeping papers and important documents safe."
},
{
    id: 19,
    name: "Pencil Case",
    category: "Accessories",
    price: 2500,
    icon: "🖊️",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=700",
    description: "Keep pens, pencils and small stationery items together."
},
{
    id: 20,
    name: "Ruler Set",
    category: "Writing",
    price: 1200,
    icon: "📏",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=700",
    description: "Useful measuring tools for drawing and classroom work."
},
{
    id: 21,
    name: "Highlighter Pack",
    category: "Writing",
    price: 2200,
    icon: "🖍️",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=700",
    description: "Make important notes and study points stand out."
},
{
    id: 22,
    name: "Permanent Marker Set",
    category: "Writing",
    price: 3000,
    icon: "🖊️",
    image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=700",
    description: "Markers for labels, projects and everyday office use."
},
{
    id: 23,
    name: "Stapler Set",
    category: "Accessories",
    price: 3500,
    icon: "📎",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=700",
    description: "A practical stapler set for organising loose papers."
},
{
    id: 24,
    name: "Paper Clips Pack",
    category: "Accessories",
    price: 800,
    icon: "📎",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=700",
    description: "Simple paper clips for keeping documents together."
},
{
    id: 25,
    name: "Glue Stick",
    category: "Art",
    price: 1000,
    icon: "🧴",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700",
    description: "A useful adhesive for school, craft and paper projects."
},
{
    id: 26,
    name: "Calculator",
    category: "Writing",
    price: 6500,
    icon: "🧮",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=700",
    description: "A handy calculator for everyday study and office calculations."
},
{
    id: 27,
    name: "Paint Brushes Set",
    category: "Art",
    price: 3800,
    icon: "🖌️",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700",
    description: "A set of brushes for painting, colouring and creative work."
}];
const money = amount => "₦" + Number(amount).toLocaleString("en-NG");
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("wisdomCart")) || []
    }
    catch(e) {
        return[]
    }
}
function saveCart(cart) {
    localStorage.setItem("wisdomCart", JSON.stringify(cart));
    updateCartCount()
}
function updateCartCount() {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(el => el.textContent = count)
}
function addToCart(id, qty = 1) {
    const cart = getCart();
    const found = cart.find(item => item.id === Number(id));
    if(found) found.quantity += Number(qty);
    else cart.push( {
        id: Number(id), quantity: Number(qty)
    });
    saveCart(cart);
    alert("Added to your cart!")
}
function changeQuantity(id, change) {
    let cart = getCart();
    const item = cart.find(p => p.id === Number(id));
    if(item) item.quantity += change;
    cart = cart.filter(p => p.quantity > 0);
    saveCart(cart);
    renderCart();
    renderCheckoutSummary()
}
function removeFromCart(id) {
    saveCart(getCart().filter(item => item.id !== Number(id)));
    renderCart();
    renderCheckoutSummary()
}
function productCard(p) {
    return `<article class="product-card"><a href="product.html?id=${p.id}" class="product-art" aria-label="View ${p.name}"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.icon}'"></a><h3>${p.name}</h3><p class="muted">${p.category}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="small-btn" onclick="addToCart(${p.id})">Add to cart</button></div></article>`
}
function renderFeatured() {
    const el = document.getElementById("featuredProducts");
    if(el) el.innerHTML = products.slice(0, 4).map(productCard).join("")
}
function renderShop() {
    const el = document.getElementById("shopProducts");
    if( ! el) return;
    const search = (document.getElementById("searchInput") ?.value || "").toLowerCase();
    const category = document.getElementById("categoryFilter") ?.value || new URLSearchParams(location.search).get("category") || "all";
    const filtered = products.filter(p => (p.name.toLowerCase().includes(search) || p.category.toLowerCase().includes(search)) && (category === "all" || p.category === category));
    el.innerHTML = filtered.length ? filtered.map(productCard).join(""): '<div class="empty-state">No products found. Try another search.</div>'
}
function renderProduct() {
    const el = document.getElementById("productDetails");
    if( ! el) return;
    const id = Number(new URLSearchParams(location.search).get("id"));
    const p = products.find(item => item.id === id) || products[0];
    document.title = p.name + " | Wisdom Collections";
    el.innerHTML = `<div class="detail-art"><img src="${p.image}" alt="${p.name}" onerror="this.style.display='none';this.parentElement.textContent='${p.icon}'"></div><div class="detail-info"><p class="eyebrow">${p.category}</p><h1>${p.name}</h1><p class="muted">${p.description}</p><p class="price">${money(p.price)}</p><label>Quantity <input class="qty-input" id="detailQty" type="number" min="1" value="1"></label><button class="btn" onclick="addToCart(${p.id},Math.max(1,Number(document.getElementById('detailQty').value)||1))">Add to cart</button><p><a class="text-link" href="shop.html">← Back to shop</a></p></div>`
}
function renderCart() {
    const el = document.getElementById("cartContents");
    if( ! el) return;
    const cart = getCart();
    if( ! cart.length) {
        el.innerHTML = '<div class="empty-state"><h2>Your cart is empty</h2><p class="muted">You have not added any stationery yet.</p><a class="btn" href="shop.html">Start shopping</a></div>';
        return
    }
    let total = 0;
    const rows = cart.map(item => {
        const p = products.find(x => x.id === item.id); if( ! p) return ""; total += p.price * item.quantity; return `<div class="cart-row"><div><h3>${p.icon} ${p.name}</h3><p>${money(p.price)} each</p></div><div class="quantity-controls"><button onclick="changeQuantity(${p.id},-1)">−</button><strong>${item.quantity}</strong><button onclick="changeQuantity(${p.id},1)">+</button></div><strong>${money(p.price*item.quantity)}</strong><button class="remove-btn" onclick="removeFromCart(${p.id})">Remove</button></div>`
    }).join("");
    el.innerHTML = rows + `<div class="cart-summary"><div class="summary-line"><span>Subtotal</span><strong>${money(total)}</strong></div><div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div><a class="btn" href="checkout.html">Continue to checkout</a></div>`
}
function renderCheckoutSummary() {
    const el = document.getElementById("checkoutSummary");
    if( ! el) return;
    const cart = getCart();
    const total = cart.reduce((sum, item) => {
        const p = products.find(x => x.id === item.id); return sum + (p ? p.price * item.quantity: 0)
    }, 0);
    el.innerHTML = `<h2>Order summary</h2>${cart.map(item=>{const p=products.find(x=>x.id===item.id);return p?`<div class="summary-line"><span>${p.name} × ${item.quantity}</span><strong>${money(p.price*item.quantity)}</strong></div>`:""}).join("")}<div class="summary-line summary-total"><span>Total</span><span>${money(total)}</span></div><p class="tiny muted">Delivery fees, if any, are not included in this demo.</p>`
}
function toggleMenu() {
    document.getElementById("mainNav") ?.classList.toggle("open")
}
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount(); renderFeatured(); renderShop(); renderProduct(); renderCart(); renderCheckoutSummary(); document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear()); const checkout = document.getElementById("checkoutForm"); if(checkout) checkout.addEventListener("submit", e => {
        e.preventDefault(); if( ! getCart().length) {
            alert("Your cart is empty."); return
        }
        const data = new FormData(checkout); const lines = getCart().map(item => {
            const p = products.find(x => x.id === item.id); return p ? `${p.name} x ${item.quantity} = ${money(p.price*item.quantity)}`: ""
        }).filter(Boolean); const total = getCart().reduce((sum, item) => {
            const p = products.find(x => x.id === item.id); return sum + (p ? p.price * item.quantity: 0)
        }, 0); const message = `Hello Wisdom Collections! I want to place an order:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email")||"Not provided"}\nDelivery address: ${data.get("address")}`; window.open(`https://wa.me/2349167053499?text=${encodeURIComponent(message)}`, "_blank")
    }); const contact = document.getElementById("contactForm"); if(contact) contact.addEventListener("submit", e => {
        e.preventDefault(); const data = new FormData(contact); const message = `Hello Wisdom Collections!\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nMessage: ${data.get("message")}`; window.open(`https://wa.me/2349167053499?text=${encodeURIComponent(message)}`, "_blank"); document.getElementById("contactNotice").textContent = "WhatsApp message prepared. Tap Send in WhatsApp."
    });
});
