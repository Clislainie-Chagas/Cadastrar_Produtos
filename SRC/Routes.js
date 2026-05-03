const { Router } = require('express')
const ProductControllers = require('./Controllers/ProductControllers')

const routes = Router()

routes.get('/health', (req, res) => {
    return res.status(200).json({ message: "Server is ok..." })
})

routes.post('/products', ProductControllers.store)
routes.get('/products', ProductControllers.index)
routes.get('/products/:id', ProductControllers.show)
routes.put('/products/:id', ProductControllers.update)
routes.delete('/products/:id', ProductControllers.destroy)

module.exports = routes
