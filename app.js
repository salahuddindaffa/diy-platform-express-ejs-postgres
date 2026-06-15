const express = require('express');
const router = require('./routers');
const app = express()

const port = 3000
app.set ('view engine', 'ejs');
app.set('views', "./view")
app.use(express.urlencoded({extended:false}))
app.use("/",router)
app.listen(port,()=> {
    console.log(`port ${port} jalan`);
})