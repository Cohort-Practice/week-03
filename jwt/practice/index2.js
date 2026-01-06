const jwt = require("jsonwebtoken")

const value = {
    name : "roy",
    accountNumber : 987654321
}

const token = jwt.sign(value , "secret");
console.log(token)