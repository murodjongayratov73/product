const searchInput = document.getElementById("search");
const loader = document.querySelector(".loader");
const box = document.querySelector(".box");
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");

let allProducts = [];

toggleBtn.onclick = () => {
   toggleBtn.classList.toggle("rotate");
    sidebar.classList.toggle("closed");
   
};

function showLoading() {
    loader.style.display = "flex";
}
function hideLoading() {
    loader.style.display = "none";
}

function renderFunc(products) {
    box.innerHTML = "";
    if (!products.length) {
        box.innerHTML = "<h3>Mahsulot topilmadi</h3>";
        return;
    }

    products.forEach(item => {
        box.innerHTML += `
            <div class="item">
                <img src="${item.thumbnail}" alt="">
                <h5>${item.title}</h5>
                <span>$${item.price}</span>
            </div>
        `;
    });
}

async function fetchAllProducts() {
    showLoading();
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    hideLoading();

    allProducts = data.products;
    renderFunc(allProducts);
}
fetchAllProducts();

searchInput.addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    const filtered = allProducts.filter(p =>
        p.title.toLowerCase().includes(value)
    );
    renderFunc(filtered);
});
