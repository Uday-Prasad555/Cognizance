import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import passport from "passport";
import GoogleStrategy from "passport-google-oauth";
import session from "express-session";
import env from "dotenv";

const app = express();
const port = 3000;
const db= new pg.Client({
    user:"postgres",
    host:"localhost",
    database:"cognizancce",
    password:"1234",
    port:"5433"
}); 
db.connect();
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index.ejs");
});
app.get("/admin/login", (req, res) => {
    res.render("login.ejs");
});
app.post("/submit",async (req,res)=>{
    let name= req.body.name;
    let phno= req.body.phone;
    let message=req.body.message;
    let email= req.body.email;
    try{
    await db.query("insert into enrollment(name,phno,msg,email) values($1,$2,$3,$4)",
        [name,phno,message,email]);
    res.redirect("/");}
    catch(err){
        console.log(err);
    }
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});