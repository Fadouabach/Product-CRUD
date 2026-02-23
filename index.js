const express = require('express')
const cors =require ('cors')
const morgan =require ('morgan')
const dotenv = require ('dotenv')
const mongoose = require('mongoose')
dotenv.config()
const Product = require('./modules/Products')
const PORT = process.env.PORT
const URL_mongodb = process.env.URL_mongodb

mongoose.connect(URL_mongodb)
.then(()=>{
    console.log("connected tp database successfully");
})
.catch(()=>{
    console.log("error connecting to database",err);
})
const app = express()

app.use(express.json())
app.use(morgan('combined'))
app.use(cors())

 //create product
 app.get('/api/users',async(req,res)=>{
    const products = await Product.find()
    res.json(products)
 })

app.post('/api/product',(req,res)=>{
    const {name, price, description, image } =req.body
    const product = new Product()
    product.name= name
    product.price= price
    product.description= description
    product.image= image
    product.save()
    .then((data)=>{
        res.json(data)
    })
    .catch((err)=>{
        res.json(err)
    })
})

app.post('/api/product',(req,res)=>{
    const data = req.body
    Product.insertMany(data)
    .then(()=>{
        res.json({data:data.length})
    })
    .catch((err)=>{
        res.json(err)
    })
})

app.get('/api/products',(req,res)=>{
    Product.find()
    .then((err)=>{
        res.json(data)
    })
    .catch((err)=>{
        res.json(err)
    })
})
//update product (PUT)
app.put('/api/product/:id',(req, res)=>{
    const id =req.params.id
    const {name, price, description, image}= req.body
    const product = Product.findBiIdAndUpdate(id,{
        name: name,
        price: price,
        description: description,
        image: image,
    },{new:true})
    .then((data)=>{
        res.json(data)
    })
    .catch((err)=>{
        res.json(err)
    })
})

//delete user
app.delete('/api/product/:id', (req,res)=>{
    const id = req.params.id
    const product = Product.findBiIdAndDelete(id)
    .then((data)=>{
        res.json(data)
    })
    .catch((err)=>{
        res.json(err)
    })
})


app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})
