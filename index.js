require('dotenv').config()
//For accessing variables use process.env.__            ___ dash represnts whatever variable u have stored in the .env file

//The below has come from express js 
const express = require('express');
/*the above line is the alternate way of writing->
import express from "express"
*/ 
const app = express();
/* App is a very powerful variable
Understand it like this -> Math.pie , Math.sqrt ye sab karsakte to waise hi App me bhi bohot saari functionalities aajati .
*/

const port = 4000;
//there are 65k ports , many of them are free , 3000 ki jagah 4000 bhi use kar sakte the 

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter' , (req , res) =>{
  res.send('hello twitter');
});
app.get('/login' , (req , res)=>{
  res.send('<h1>Hello , Login at Chai aur code</h1>')
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
app.listen(process.env.PORT , () => {
  console.log(`Example app listening on port in production ${process.env.PORT}`);
});
