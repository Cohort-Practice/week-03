const jwt = require("jsonwebtoken")

// decode -> verify -> Generate

const value = {
    name : "arijit",
    accountNumber : 123456789
}

// const token = jwt.sign(value , "secret");
// console.log(token)

const token = jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiYXJpaml0IiwiYWNjb3VudE51bWJlciI6MTIzNDU2Nzg5LCJpYXQiOjE3NjYwMjk3Mjl9.XX3VscqHzjBWJ57ySYyaqVekzWliPw88vqAiWD0uvHc","secret") 
console.log(token)