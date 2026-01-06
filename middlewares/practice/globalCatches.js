const express = require("express");
const app = express();

app.use(express.json());

app.post("/health-check", function(req, res){
    const kidneys = req.body.kidneys;
    const kidneyLength = kidneys.length;
    res.send("you have"+ kidneyLength + " kidneys")
});

// global catches
app.use(function(err, req, res, next){
    res.json({
        "message": "Sorry Something is Wrong"
    })
});

app.listen(3000);