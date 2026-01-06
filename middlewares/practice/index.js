const express = require('express');
const app = express();


app.get("/health-check", function (req, res) {
    const userName = req.query.userName;
    const password = req.query.password;
    const kidneyID = req.query.kidneyID;

    if (!(userName != "arijit" && password != "admin123")) {
        res.status(400).json({
            "message":"Something up with your inputs"
        })
       return
    }
     if (kidneyID != 1 && kidneyID != 2) {
            res.status(400).json({
                "message": "Something up with your inputs"
            })
            return
        }
    res.json({
        "message": "Your Kidney is Fine!"
    })
})
app.listen(3000);