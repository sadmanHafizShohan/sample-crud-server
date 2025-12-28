const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 3000;



// middleware
app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://shohan:HuWfl33AaZ9YIZVm@practice-project.v8ms78w.mongodb.net/?appName=practice-project";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    const database = client.db('usersdb');
    const usersCollection = database.collection('users')

    app.get('/users',async(req,res)=>{
        const cursor = usersCollection.find();
        const result = await cursor.toArray();
        res.send(result)
    })
    app.get('/users/:id',async(req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const result = await usersCollection.findOne(query)
        res.send(result);
    })
    app.post('/users', async (req,res)=>{
        const newUser = req.body
        console.log('data in the database', newUser)
        const result = await usersCollection.insertOne(newUser)
        res.send(result)
    })
    app.put('/users/:id',async(req,res)=>{
        const id = req.params.id
        const query = {_id: new ObjectId(id)}
        const user = await req.body
        console.log(user)

        const updatedDoc ={
            $set: {
                name: user.name,
                email: user.email
            }
        }
        const options = {upsert: true}
        const result = await usersCollection.updateOne(query, updatedDoc, options)
        res.send(result)
    })
    app.delete('/users/:id',async(req,res)=>{
        const id = req.params.id;
        console.log(id)
        const query = {_id: new ObjectId(id)}
        const result = await usersCollection.deleteOne(query)
        res.send(result)
    })
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    
  }
}
run().catch(console.dir);

app.get('/',(req, res)=>{
    res.send('server is fully running')
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})