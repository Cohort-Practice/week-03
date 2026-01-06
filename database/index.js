const express = require('express');
const app = express();
const mongoose = require('mongoose');


app.use(express.json());


mongoose.connect('mongodb+srv://arijitroy123:arijitroy123@cluster0.xuanpcx.mongodb.net/userappnew');

const User = mongoose.model('Users', {
    name: String,
    email: String,
    password: String
});

app.post("/signup", async function (req, res) {

    const username = req.body.username;
    const name = req.body.name;
    const password = req.body.password;

    const existingUser = await User.findOne({
        email: username
    });
    if (existingUser) {
        return res.status(400).send("User already exists"); 
    }

    const user = new User({
        name: name,
        email: username,
        password: password
    });
    user.save();

    res.json({
        "message": "User created successfully"
    })
})

app.listen(3000)
console.log("Server started on port 3000");