const express = require('express');
const app = express();

function userMiddlewares(req, res, next) {
    if (username != "arijit" && password != "123") {
        res.status(403).json({
            "message": "Incorrect Inputs"
        });
    } else {
        next();
    }
};


function kidneyMiddlewares(req, res, next) {
    if (kidneyID != 1 && kidneyID != 2) {
        res.status(403).json({
            "message": "Incorrect Inputs"
        })
    }
    else {
        next();
    }
}

app.get("/health-checkup", userMiddlewares, kidneyMiddlewares, function (req, res) {
    res.send("Your Heart is Healthy")
});

app.get("/kidney-checkup", kidneyMiddlewares, function (req, res) {
    res.send("Your Kidney is Healthy")
});

app.listen(3000);

