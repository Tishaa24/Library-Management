const express= require('express')
const app =express();
const PORT =2603;
app.use(express.json());

app.get('/',(req,res)=>{
    res.status(200).json({
        message : "Home Page  :-)"
    })
})

// app.all('*',(req,res)=>{
//     res.status(500).json(
//         {
//             "message" :"Not Built Yet"
//         }
//     )
// })

app.listen(PORT,()=>{
    console.log(`Server is ready at ${PORT}`)
})