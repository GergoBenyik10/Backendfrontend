const express = require('express');
const app = express();
const mysql = require('mysql2/promise');
const cors = require('cors');


const con = mysql.createPool({
port:3307,
host:"localhost",
password:"",
database:"rock_zenekarok_70s",
user:"root"
});
app.use(express.json());
app.use(cors());

app.get("/zenekar", async (reg,res) =>{
try{
    const query =("SELECT * FROM zenekarok INNER JOIN stilusok ON zenekarok.stilus_id = stilusok.id;");
const [rows] = await con.query(query)
res.json(rows)
res.status(200).json({Message:"Az adatok sikeresen megjelentek."})
}
catch{
    res.status(500).json({error:"Az adatbázis nem létezik vagy a kapcsolat nem jó."})
}
});
app.post("/ujzenekar", async (reg,res) =>{
    try{
        const {id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url} = reg.body;
        if(!id||!nev || !stilus_id || !orszag || !varos || !aktiv_evek || !tagok || !legsikeresebb_album || !kep_url){
            return res.status(400).json({hiba:"Hiányos adat!"})
        }
        const query =("INSERT INTO zenekarok (id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url) VALUES(?,?,?,?,?,?,?,?,?);");
    const [rows] = await con.query(query,[id,nev,stilus_id,orszag,varos,aktiv_evek,tagok,legsikeresebb_album,kep_url])
    res.json(rows)
    res.status(201).json({Message:"Az adatok sikeresen felkerültek."})
    }
    catch{
        res.status(500).json({error:"Az adatbázis nem létezik vagy a kapcsolat nem jó."})
    }
    });

    app.get("/stilusok", async (reg,res) =>{
        try{
            const query =("SELECT * FROM stilusok;");
        const [rows] = await con.query(query)
        res.json(rows)
        res.status(200).json({Message:"Az adatok sikeresen megjelentek."})
        }
        catch{
            res.status(500).json({error:"Az adatbázis nem létezik vagy a kapcsolat nem jó."})
        }
        });
app.listen(3000,() =>{
    console.log("A szerver fut a http://localhost:3000 porton")
})