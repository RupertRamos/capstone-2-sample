const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const cartRoutes = require("./routes/cartRoutes");

// Add the database connection
mongoose.connect("mongodb://RupertRamos09:admin123@ac-ovbc5t1-shard-00-00.re3gm0t.mongodb.net:27017,ac-ovbc5t1-shard-00-01.re3gm0t.mongodb.net:27017,ac-ovbc5t1-shard-00-02.re3gm0t.mongodb.net:27017/E-Commerce-API?ssl=true&replicaSet=atlas-3ndhhq-shard-0&authSource=admin&appName=Zuitt-Batch224");

// Creates an instance of a database
let db = mongoose.connection;

db.on("error", console.error.bind(console, "connection error"));

db.once("open", () => console.log("We're connected to MongoDB Compass."));





// Server setup
const app = express();

//To be updated
const corsOptions = {
	origin: ['http://localhost:3000', 'https://agitated-goldwasser-4eebd5.netlify.app'],
	optionsSuccessStatus: 200
}

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended:true}))

//connect routes
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/orders", orderRoutes);
app.use("/cart", cartRoutes);

app.listen(process.env.PORT || 4000, () => {
    console.log(`API is now online on port ${ process.env.PORT || 4000 }`)
});

module.exports = { app, mongoose };
