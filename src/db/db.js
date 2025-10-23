const mongoose = require('mongoose');

const connectDB = async () => {
    mongoose.connect("mongodb://localhost:27017/crudOperations")
    .then(() => console.log("Connected to DB"))
    .catch((err) => console.log(err))
}

module.exports = connectDB