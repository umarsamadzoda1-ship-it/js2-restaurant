async function cleanCart() {
    try {
        let res = await fetch(URL_API);
        let data = await res.json();
        
        // Находим только продукты и отправляем массив DELETE запросов
        let products = data.filter(item => item.nameProduct);
        
        for (let item of products) {
            await fetch(`${URL_API}/${item.id}`, { method: "DELETE" });
        }
    } catch (err) 
    { console.error(err); }
}

cleanCart();