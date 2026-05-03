const ProductModel = require('../Models/ProductModel')

class ProductControllers {
    async store(req, res) {
        const { title, description, price } = req.body
        const productAlreadyExists = await ProductModel.findOne({ title })

        if (productAlreadyExists) {
            return res.status(400).json({ message: 'This name already exists!' })
        }
        if (!title || !description || !price) {
            return res.status(400).json({ message: 'Title, Description or Price is not exists' })
        }

        try {
            const createdProduct = await ProductModel.create(req.body)
            return res.status(200).json(createdProduct)

        } catch (error) {
            return res.status(500).json({ message: 'Error in the system' })
        }
    }
    async index(req, res) {
        const products = await ProductModel.find()
        return res.status(200).json({ products })
    }
    async show(req, res) {
        try {
            const { id } = req.params

            const products = await ProductModel.findById(id)

            if (!products) {
                return res.status(404).json({ message: 'Product does not existsF' })
            }
            return res.status(200).json(products)
        } catch (error) {
            return res.status(404).json({ message: 'Failed to list product' })
        }
    }
    async update(req, res) {
        const productUpdateExists = await ProductModel.findOne({ title })

        if (productUpdateExists) {
            return res.status(400).json({ message: 'This Update exists!' })
        }
        try {
            const { id } = req.params
            await ProductModel.findByIdAndUpdate(id, req.body)
            return res.status(200).json({ message: "Product Update with sucess" })
        } catch (erro) {
            return res.status(404).json({ message: 'Failed to list product' })
        }

    }
    async destroy(req, res) {
        try {
            const { id } = req.params
            const productDeleted = await ProductModel.findByIdAndDelete(id)

            if (!productDeleted) {
                return res.status(404).json({ message: 'Product does not exists' })
            }
            return res.status(200).json(productDeleted)

        } catch (error) {
            return res.status(404).json({ message: 'Failed to delete product' })
        }

    }
}
module.exports = new ProductControllers()