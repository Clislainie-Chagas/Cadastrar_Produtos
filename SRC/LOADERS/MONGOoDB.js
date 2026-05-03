const mongoose = require('mongoose');


async function startDB() {
    await mongoose.connect('mongodb://<SenhaUser>@ac-l5iwy9c-shard-00-00.9wc7jms.mongodb.net:27017,ac-l5iwy9c-shard-00-01.9wc7jms.mongodb.net:27017,ac-l5iwy9c-shard-00-02.9wc7jms.mongodb.net:27017/?ssl=true&replicaSet=atlas-sid7de-shard-0&authSource=admin&appName=Clis-Cluster')
    // no lugar do user e senha user é feito a torca por usuaário e senha pessoal de cada pessoa. Esta pasta é apenas demonstrativa.
    // A pasta original não pode ir com senha no "COMMIT", por segurança
}

module.exports = startDB