let allFoods = document.querySelector(".allFoods");

async function getMenu() {
    try {
        let response = await fetch(URL_API);
        let data = await response.json();
        allFoods.innerHTML = "";

        // Показываем только валидные блюда
        let products = data.filter(item => item.nameProduct);

        products.forEach((food) => {
            let card = document.createElement("div");
            card.className = "card";
            
            let imgUrl = localImages[food.nameProduct] || food.logoProduct;
            let favorites = JSON.parse(localStorage.getItem("favFoods")) || [];
            let isLiked = favorites.some(f => f.id === food.id) ? "liked" : "";

            card.innerHTML = `
                <div class="img-box">
                    <img src="${imgUrl}" class="food-img">
                    <button class="likeBtn ${isLiked}">❤</button>
                </div>
                <div class="info">
                    <h3>${food.nameProduct}</h3>
                    <div class="row">
                        <span class="price">$${parseFloat(food.priceProduct).toFixed(2)}</span>
                        <button class="addBtn">Add</button>
                    </div>
                </div>
            `;

            // Перейти на детали при клике на картинку
            card.querySelector(".food-img").onclick = () => {
                location.href = `details.html?id=${food.id}`;
            };

            // Клик на добавление в корзину (счетчик кликов)
            card.querySelector(".addBtn").onclick = () => {
                addToCart(food);
            };

            // Клик на лайк
            card.querySelector(".likeBtn").onclick = (e) => {
                toggleLike(food, e.target);
            };

            allFoods.appendChild(card);
        });
    } catch (err) { console.error(err); }
}

async function addToCart(food) {
    try {
        let res = await fetch(URL_API);
        let cartData = await res.json();
        let existing = cartData.find(item => item.nameProduct === food.nameProduct);

        if (existing) {
            let currentCount = parseInt(existing.countProduct) || 1;
            await fetch(`${URL_API}/${existing.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ countProduct: currentCount + 1 })
            });
        } else {
            await fetch(URL_API, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nameProduct: food.nameProduct, priceProduct: food.priceProduct, countProduct: 1 })
            });
        }
        updateBadge();
    } catch (err) { console.error(err); }
}

function toggleLike(food, btn) {
    let favorites = JSON.parse(localStorage.getItem("favFoods")) || [];
    let index = favorites.findIndex(f => f.id === food.id);

    if (index > -1) {
        favorites.splice(index, 1);
        btn.classList.remove("liked");
    } else {
        favorites.push(food);
        btn.classList.add("liked");
    }
    localStorage.setItem("favFoods", JSON.stringify(favorites));
}

getMenu();
updateBadge();