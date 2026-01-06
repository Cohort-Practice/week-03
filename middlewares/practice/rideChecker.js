const express = require('express');

const app = express();

function isOldEnoughMiddleware(req, res, next) {
    const age = req.query.age;  
    if (age >= 14) {
        next();
    }
    else {
        res.json({
            msg: "Sorry you are not old enough to ride the ride one"

        })
    }
}

app.get("/ride1",isOldEnoughMiddleware, function (req, res) {
    res.json({
        msg: "You have successfully riden the ride one"
    })
})


app.get("/ride2", isOldEnoughMiddleware ,function (req, res) {
        res.json({
            msg: "You have successfully riden the ride two"
        })
})


app.listen(3000);
console.log("server is running")