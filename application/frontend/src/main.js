import "./style.css";
API = import.meta.env.VITE_API_URL || "http://localhost:3000";
const productsEl = document.querySelector("#products");
const statusEl = document.querySelector("#status");

async function loadProducts() {
  statusEl.textContent = "Loading…";
  try {
    const response = await fetch(`${API}/api/products`);
    if (!response.ok) throw new Error(`API returned ${response.status}`);
    const products = await response.json();
    productsEl.innerHTML = products.map(p =>
      `<article class="product"><strong>${escapeHtml(p.name)}</strong><span>$${Number(p.price).toFixed(2)}</span><small>Stock: ${p.stock}</small></article>`
    ).join("") || "<p>No products yet.</p>";
    statusEl.textContent = `${products.length} product(s) loaded`;
  } catch (error) {
    statusEl.textContent = `API unavailable: ${error.message}. Start the backend and check VITE_API_URL.`;
  }
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
document.querySelector("#refresh").addEventListener("click", loadProducts);
document.querySelector("#product-form").addEventListener("submit", async event => {
  event.preventDefault();
  const payload = {
    name: document.querySelector("#name").value.trim(),
    price: Number(document.querySelector("#price").value),
    stock: Number(document.querySelector("#stock").value)
  };
  try {
    const response = await fetch(`${API}/api/products`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Request failed");
    event.target.reset();
    document.querySelector("#stock").value = 1;
    await loadProducts();
  } catch (error) { statusEl.textContent = error.message; }
});
loadProducts();
