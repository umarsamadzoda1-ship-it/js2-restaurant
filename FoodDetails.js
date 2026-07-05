let targetFood = document.querySelector(".targetFood");
let params = new URLSearchParams(window.location.search);
let foodId = params.get("id");

async function getDetails() {
    try {
        let res = await fetch(`${URL_API}/${foodId}`);
        let food = await res.json();

        let imgUrl = localImages[food.nameProduct] || food.logoProduct;

        targetFood.innerHTML = `
            <img src="${imgUrl}">
            <div class="content">
                <h2>${food.nameProduct}</h2>
                <p style="margin: 15px 0; color: #666;">${food.descriptionProduct || 'No description provided.'}</p>
                <h3>Cooking Time: ${food.cookingTime || 30} mins</h3>
                <div class="row">
                    <span class="price" style="font-size: 24px;">$${parseFloat(food.priceProduct).toFixed(2)}</span>
                </div>
            </div>
        `;
    } catch (err) { console.error(err); }
}

getDetails();
updateBadge();