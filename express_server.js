    //express server example from the slides
    const express = require('express');
    const routes = require("./routes");

    const app = express();

    app.use(express.urlencoded({extended: true}));
    app.use(express.json());

    app.use("/", routes);
    const PORT = process.env.PORT || 8000
    app.listen(PORT,()=> console.log(`Server started on port ${PORT}`));

    //Get request
    app.get("/", function(req,res){
        res.send('<h1>Hello World</h1>')
    })
    app.post("/", function(req,res){
        console.log(req.body)
        res.send()
    })  

   // app.get("/about", (req,res)=>{
   //     res.send('about')
   // })

    app.get(/a/, (req,res)=>{
        res.send('/a/')
    })

  //  app.get(/.*fly$/, (req,res)=>{
   //     res.send('/.*fly$/')
  //  })

    app.get('/users/:userId/books/:bookId', (req,res)=>{
        res.send(req.params)
    })

    app.get('/flights/:from-:to', (req,res)=>{
        res.send(req.params)
    })
  //  app.get('/user/:userId(\\d+)', (req,res)=>{
  //      res.send(req.params)
  //  })
    app.get('/b', (req,res, next)=>{
        console.log('Response is sent by the next function')
        next()
    },(req, res) =>{
        res.send('Hello from B!')
    })

    const hello_1 = function(req,res, next){
        console.log('Hello 1')
        next()
    }

    const hello_2 = function(req,res, next){
        console.log('Hello 2')
        next()
        console.log('Hello 2 after response sent')
    }

    app.get('/c', [hello_1,hello_2],(req,res, next)=>{
        console.log('Response is sent by the next function')
        next()
        console.log('Printed after response sent')
    },(req, res) =>{
        console.log('Hello from C!')
        res.send('Hello from C!')
    })

    app.route('/book')
        .get((req,res)=>{
            res.send("Get a random book")
        })
        .post((req,res)=>{
            console.log(req.body)
            res.json(req.body)
        })
        .put((req,res)=>{
            console.log(req.body)
            res.send("Update the book")
        })