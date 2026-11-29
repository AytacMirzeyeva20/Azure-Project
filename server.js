
import express from "express";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Azure API Gateway Project is Running!");
});

const products = [
    { id: 1, name: "Coffee", price: 5, category: "Drink" },
    { id: 2, name: "Tea", price: 3, category: "Drink" },
    { id: 3, name: "Cheesecake", price: 7, category: "Dessert" },
    { id: 4, name: "Cappuccino", price: 6, category: "Drink" },
    { id: 5, name: "Latte", price: 6, category: "Drink" },
    { id: 6, name: "Mocha", price: 7, category: "Drink" },
    { id: 7, name: "Americano", price: 4, category: "Drink" },
    { id: 8, name: "Hot Chocolate", price: 5, category: "Drink" },
    { id: 9, name: "Pancake", price: 8, category: "Dessert" },
    { id: 10, name: "Chocolate Cake", price: 9, category: "Dessert" },
    { id: 11, name: "Iced Latte", price: 7, category: "Drink" },
    { id: 12, name: "Orange Juice", price: 4, category: "Drink" },
    { id: 13, name: "Brownie", price: 5, category: "Dessert" },
    { id: 14, name: "Croissant", price: 4, category: "Bakery" },
    { id: 15, name: "Muffin", price: 5, category: "Bakery" }
];

app.get("/products", (req, res) => {
    res.status(200).json(products);
});

app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
