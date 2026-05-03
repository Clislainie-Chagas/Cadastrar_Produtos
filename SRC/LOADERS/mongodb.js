
const mongoose = require('mongoose');


async function startDB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log('Mongo conectado'))
        .catch(err => console.error(err))
}




module.exports = startDB