
const app = require('./app')
const Loaders = require('./LOADERS/index')

Loaders.start()

app.listen(3000, () => console.log('Server is running on port 3000'))
