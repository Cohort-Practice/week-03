const zod = require("zod");

function validateInput(obj){
const schema = zod.object({
    email : zod.string().email(),
    password: zod.string().min(3)
})
const response = schema.safeParse(obj);
console.log(response);
}

app.post("/login", function(req, res){
    const response = validateInput(req.body);
    if(!response.success){
        res.json({
            msg: "Invalid Input"
        })
        return 
    }
})