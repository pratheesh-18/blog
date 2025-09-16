const dotenv = require("dotenv")
const cloudinary = require("cloudinary")
const express = require("express")
const postsRoute =require("./Routes/BlogRoute.js") ;
const Categoryroute =require("./Routes/CategoryRoute.js");
const UserRoute = require("./Routes/UserRoute.js")







const app = express();
const PORT=4000





app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  res.append("Access-Control-Allow-Origin", "*");
  res.append("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
  res.append("Access-Control-Allow-Headers", "*");
  next();
});


app.use('/upload', express.static('upload'));
app.use('/posts',postsRoute )
app.use('/category',Categoryroute)
app.use('/user',UserRoute)



app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`)
  })