const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


// middleware
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

//mongodb connection

mongoose.connect("mongodb+srv://admin:admin@riddhimacluster.m8cyho5.mongodb.net/Sharda?retryWrites=true&w=majority&appName=RiddhimaCluster").then(() => {
    console.log("mongodb connect succesfully");
}).catch((err) => {
    console.log("failed", err);
})


// schema + model

const userSchema = new mongoose.Schema(
    {
        name: String,
        email: String,
        password: String,
        age: Number

    }
)

const User = mongoose.model("User", userSchema);


//routes
//crud

app.post('/users', async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (err) {
        res.status(400).json({ error: err.message })

    }
})

app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });

    }
})

// read one user

app.get('/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) res.status(404).json({ msg: "User not found" });
        res.json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });


    }



})

// upadate a user by id

app.put('/users/:id', async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // return upadated user
        );

        if (!user) res.status(404).json({ msg: "user not found" });
        res.json(user);
    } catch (error) {
        res.status(200).json({ error: error.message });

    }

})


// DELETE
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ msg: "User not found" });
        res.json({ msg: "User deleted" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});





// start server

app.listen(PORT, () => { console.log(`server is running on port ${PORT}`) })