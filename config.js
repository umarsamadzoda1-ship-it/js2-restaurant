let URL_API = "https://6a479ce5abfcbaade118bd7e.mockapi.io/Cart";

let localImages = {
    "Truffle Margherita": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    "Wagyu Smash": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    "Iced Matcha & Pastry": "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500",
    "Molten Cacao Volcano": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
};


async function updateBadge() {
    try {
        let res = await fetch(URL_API);
        let data = await res.json();
        let badge = document.querySelector("#cart-count");
        if (badge) {
            let total = data
                .filter(item => item.nameProduct)
                .reduce((sum, item) => sum + (parseInt(item.countProduct) || 0), 0);
            badge.innerText = total;
        }
    } catch (err) { console.error(err); }
}