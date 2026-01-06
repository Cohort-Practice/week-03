const zod = require("zod");

function validateInput(obj){
const schema = zod.object({
    email : zod.string().email(),
    password: zod.string().min(3)
})
const response = schema.safeParse(obj);
console.log(response);
}

validateInput({
    email: "arijitroy@gmail.com",
    password: "admin123"
})