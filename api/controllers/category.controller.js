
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
}

export const productsController = async (req, res) => {

    try {

        const arr = [
            {
                id: 1,
                name: "iPhone 15 pro",
                price: 1299,
                img_url: "/image/no_image.png"
            }
        ]

        res.send(arr);
    } catch (err) {

        console.log(err);
    }
}