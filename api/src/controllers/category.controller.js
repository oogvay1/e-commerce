import { executeQuery } from "../utils/db.js";

export const categoryController = async (req, res) => {

    try {

        const arr = [
            {
                id: 1,
                name: "Electronics",
            }
        ]

        res.send(arr);
    } catch (err) {

        console.log(err);
    }
};

export const productsController = async (req, res) => {
    try {
        const categoryId = req.params.id;

        const products = await executeQuery(
            `SELECT DISTINCT(id), name, price, img_url
            FROM products
            LIMIT 5 OFFSET ($1 - 1) * 5;`,
            [categoryId]
        );

        res.json(products);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};
