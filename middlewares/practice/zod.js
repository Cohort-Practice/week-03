const express = require("express");
const zod = require("zod");
const app = express();

const schema = zod.array(zod.number());

// email : string 
// password : atleat 8 letters
// country : string ( in or us)

const schema = zod.object({
    email:zod.string(),
    password : zod.string(),
    country: zod.literal("IN").or(zod.literal("US")),
    kidneys: zod.array(zod.number())
});


app.use(express.json());

app.post("/health-checkup", function (req, res) {
  const kidneys = req.body.kidneys;
  const response = schema.safeParse(kidneys);

  if (!response.success) {
    res.status(411).json({
      message: "Input Invalid",
    });
  } else {
    res.json({
      response
    });
  }
});

app.listen(3000);
console.log("Hello From Server"); 