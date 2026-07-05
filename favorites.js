let favsList = document.querySelector(".favsList");

function getFavorites() {
    let favorites = JSON.parse(localStorage.getItem("favFoods")) || [];
    favsList.innerHTML = "";

    if (favorites.length === 0) {
        favsList.innerHTML = "<h3>Your favorites list is empty.</h3>";
        return;
    }

    favorites.forEach(food => {
        let card = document.createElement("div");
        card.className = "card";
        let imgUrl = localImages[food.nameProduct] || food.logoProduct;

        card.innerHTML = `
            <div class="img-box">
                <img src="${imgUrl}">
                <button class="likeBtn liked">❤</button>
            </div>
            <div class="info">
                <h3>${food.nameProduct}</h3>
                <div class="row">
                    <span class="price">$${parseFloat(food.priceProduct).toFixed(2)}</span>
                </div>
            </div>
        `;

        card.querySelector(".likeBtn").onclick = () => {
            removeFavorite(food.id);
        };

        favsList.appendChild(card);
    });
}

function removeFavorite(id) {
    let favorites = JSON.parse(localStorage.getItem("favFoods")) || [];
    favorites = favorites.filter(f => f.id !== id);
    localStorage.setItem("favFoods", JSON.stringify(favorites));
    getFavorites();
}

getFavorites();
updateBadge();