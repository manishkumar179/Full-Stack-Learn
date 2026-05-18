require("dotenv").config()
const app = require("./src/app");


let PORT = process.env.PORT

app.listen(PORT , ()=>{
    console.log(`Server is running on port ${PORT}`)
})