let cartList = document.querySelector(".cartList");

async function getCart() {
    try {
        let res = await fetch(URL_API);
        let data = await res.json();
        cartList.innerHTML = "";
        let subtotal = 0;

        let cartItems = data.filter(item => item.nameProduct);

        if (cartItems.length === 0) {
            cartList.innerHTML = "<h3>Your cart is empty.</h3>";
            document.querySelector("#sub").innerText = "$0.00";
            return;
        }

        cartItems.forEach(item => {
            let row = document.createElement("div");
            row.className = "item";
            let imgUrl = localImages[item.nameProduct] || item.logoProduct;
            let price = parseFloat(item.priceProduct) || 0;
            let qty = parseInt(item.countProduct) || 1;
            subtotal += price * qty;

            row.innerHTML = `
                <img src="${imgUrl}">
                <div class="item-info">
                    <h4>${item.nameProduct}</h4>
                    <small>Quantity: ${qty}</small>
                </div>
                <span class="price">$${(price * qty).toFixed(2)}</span>
                <button class="del">❌</button>
            `;

            row.querySelector(".del").onclick = () => {
                removeItem(item.id);
            };

            cartList.appendChild(row);
        });

        document.querySelector("#sub").innerText = `$${subtotal.toFixed(2)}`;
    } catch (err) { console.error(err); }
}

async function removeItem(id) {
    try {
        await fetch(`${URL_API}/${id}`, { method: "DELETE" });
        getCart();
        updateBadge();
    } catch (err) { console.error(err); }
}

getCart();
updateBadge();