let orderForm = document.querySelector("#orderForm");

orderForm.onsubmit = async (e) => {
    e.preventDefault();

    let orderInfo = {
        firstname: e.target["userName"].value,
        street: e.target["userStreet"].value,
        phoneNumber: e.target["userPhone"].value,
        createdAt: new Date().toISOString()
    };

    try {
        // Сохраняем информацию о покупателе (POST в ту же базу)
        await fetch(URL_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderInfo)
        });

        location.href = "order.html";
    } catch (err) { console.error(err); }
};

updateBadge();