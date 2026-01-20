const products = [
    {
        id: 1,
        name: "Багет классический",
        category: "bread",
        price: 45,
        weight: 250,
        allergens: ["gluten"],
        vegan: false,
        image: "https://kajabi-storefronts-production.kajabi-cdn.com/kajabi-storefronts-production/sites/174853/images/XmY3WaUkQxKvJXru6hk8_baguettes.jpg",
        popular: true,
        new: false
    },
    {
        id: 2,
        name: "Круассан",
        category: "pastry",
        price: 60,
        weight: 100,
        allergens: ["gluten", "lactose"],
        vegan: false,
        image: "https://www.weekendbakery.com/wp-content/uploads/IMG_9702-720x480.jpg",
        popular: true,
        new: true
    },
    {
        id: 3,
        name: "Торт шоколадный",
        category: "cake",
        price: 500,
        weight: 1000,
        allergens: ["gluten", "lactose"],
        vegan: false,
        image: "https://www.chowhound.com/img/gallery/11-store-bought-chocolate-cakes-ranked-worst-to-best/l-intro-1736266408.jpg",
        popular: false,
        new: true
    },
    {
        id: 4,
        name: "Хлеб ржаной",
        category: "bread",
        price: 50,
        weight: 300,
        allergens: ["gluten"],
        vegan: true,
        image: "https://www.kroger.com/product/images/large/front/0004855601373",
        popular: true,
        new: false
    },
    {
        id: 5,
        name: "Пирожное эклер",
        category: "pastry",
        price: 70,
        weight: 80,
        allergens: ["gluten", "lactose"],
        vegan: false,
        image: "https://irepo.primecp.com/2016/09/300981/Creme-Filled-Eclairs_ExtraLarge1000_ID-1888595.jpg?v=1888595",
        popular: false,
        new: true
    },
    {
        id: 6,
        name: "Торт наполеон",
        category: "cake",
        price: 450,
        weight: 900,
        allergens: ["gluten", "lactose"],
        vegan: false,
        image: "https://i0.wp.com/smittenkitchen.com/wp-content/uploads/2021/12/russian-napoleon-23-scaled.jpg?fit=1200%2C800&ssl=1",
        popular: true,
        new: false
    },
    {
        id: 7,
        name: "Кофе латте",
        category: "drink",
        price: 100,
        weight: 200,
        allergens: ["lactose"],
        vegan: false,
        image: "http://www.drinksupercoffee.com/cdn/shop/articles/fae84ed5-a18c-4da8-95d8-d38d576fa3b1_latte_2a0c8c48-b26b-48a0-8079-f999ed9fa3fd.jpg?v=1746120400&width=2048",
        popular: true,
        new: false
    },
    {
        id: 8,
        name: "Чай зелёный",
        category: "drink",
        price: 80,
        weight: 150,
        allergens: [],
        vegan: true,
        image: "https://www.sugimotousa.com/asset/610d67df81ffb",
        popular: false,
        new: true
    },
    {
        id: 9,
        name: "Булочка с корицей",
        category: "pastry",
        price: 55,
        weight: 120,
        allergens: ["gluten"],
        vegan: true,
        image: "https://pickup.crustandbeyond.com/wp-content/uploads/2017/03/pastry-Cinnamon-Roll-01-CRUST-BAKERY-FENTON-MI-2960x2000.jpg",
        popular: true,
        new: false
    },
    {
        id: 10,
        name: "Хлеб безглютеновый",
        category: "bread",
        price: 70,
        weight: 250,
        allergens: [],
        vegan: true,
        image: "https://breadtopia.com/wp-content/uploads/2018/05/GFBread2.jpg",
        popular: false,
        new: true
    },
    {
        id: 11,
        name: "Торт веганский",
        category: "cake",
        price: 550,
        weight: 1000,
        allergens: [],
        vegan: true,
        image: "http://cdn2.veganbaking.net/2012/content/vegan-chocolate-cake.jpg",
        popular: false,
        new: false
    },
    {
        id: 12,
        name: "Сок апельсиновый",
        category: "drink",
        price: 90,
        weight: 250,
        allergens: [],
        vegan: true,
        image: "https://i0.wp.com/images-prod.healthline.com/hlcmsresource/images/AN_images/orange-juice-1296x728-feature.jpg?w=1155&h=1528",
        popular: true,
        new: true
    },
    // Можно добавить больше, если нужно
];

export { products };