const express = require('express')
//creating router
const router = express.Router()
//get request
router.get('/',function(req, res){
    res.send('<h1>Hello World,Express</h1>')
})
//post
router.post('/',function(req, res){
    console.log(req.body)
    res.send()
})
//about
router.get('/about',(req, res)=>{
    res.send('about using express')
})

module.exports = router;