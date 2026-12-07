const express = require('express');
const app = express();
const mysql = require('mysql2/promise');
const cors = require('cors');

const con = mysql.createPool({
port:3307,
host:"localhost",
user:"root",
database:"naprendszer",
password:""
});
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173"
  }));

app.get('/bolygok', async (reg,res) =>{
try{
    const query = "SELECT * FROM bolygok INNER JOIN bolygo_tipusok ON bolygok.tipus_id = bolygo_tipusok.tipus_id";
const [rows] = await con.query(query);
res.json(rows);
res.status(200).json({message: "Az adatok lekérése sikeres"});
}
catch{
    res.status(500).json({error: 'Adatbázis hiba történt a lekérdezéskor.'});
}
});
app.get('/tipus', async (reg,res) =>{
    try{
        const query = "SELECT * FROM bolygo_tipusok";
    const [rows] = await con.query(query);
    res.json(rows);
    res.status(200).json({message: "Az adatok lekérése sikeres"});
    }
    catch{
        res.status(500).json({error: 'Adatbázis hiba történt a lekérdezéskor.'});
    }
    });

    
app.delete('/torles/:word', async (reg,res) =>{
    try{
        const {word} = reg.params;
        if(!word){
            res.status(404).json({error: 'Nincs ilyen bolygó.'});
        }
        const query = "DELETE FROM bolygok WHERE bolygo_id = ?;";
    const [rows] = await con.query(query,[word]);
    res.json(rows);
    res.status(200).json({message: "Az adatok törlése sikeres"});
    
    }
    catch{
        res.status(500).json({error: 'Adatbázis hiba történt a törléskor.'});
    }
});



app.post('/ujbolygo', async (reg,res) =>{
    try{
        const {neve,tipus_id,tomeg,egyenlitori_sugar,holdak_szama,nap_tavolsag,fold_tavolsag,leiras,url} = reg.body;
        if(!neve||!tipus_id ||!tomeg ||!egyenlitori_sugar ||holdak_szama === undefined ||!nap_tavolsag||!fold_tavolsag||!leiras||!url){
            return res.status(400).json({error: 'A név megadása kötelező.'});
        }
        const query = "INSERT INTO bolygok (bolygo_id,neve, tipus_id, tomeg, egyenlitori_sugar, holdak_szama, nap_tavolsag, fold_tavolsag, leiras, url) VALUES(1,?,?,?,?,?,?,?,?,?);";
    const [rows] = await con.query(query,[neve,tipus_id,tomeg,egyenlitori_sugar,holdak_szama,nap_tavolsag,fold_tavolsag,leiras,url]);
    res.json(rows);
    res.status(201).json({message: "Az adatok feltöltése sikeres"});
    
    }
    catch(err){
        console.error("Adatbázis hiba:", err);
        res.status(500).json({error: 'Adatbázis hiba történt a hozzáadáskor.',err});
    }
});
app.listen(3000, ()=>{
    console.log("A szerver fut a http://localhost:3000 porton")
});