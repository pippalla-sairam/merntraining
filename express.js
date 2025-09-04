const express=require('express');
const app=express();
const port=3000;
app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World!');
});
app.get('/about',(req,res)=>{
    res.json({message:'This is express server'});
});
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});