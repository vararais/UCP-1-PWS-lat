const express = require('express');
const app = express();
const PORT = 3000;
const db = require('./models');
app.use(express.json());
app.use(
    express.urlencoded({
        extended: false,
    })
);

app.listen(PORT, () => {
    console.log('Server started on port 3000');
});

db.sequelize.sync()
    .then((result) => {
        app.listen(3000, () => {
                console.log('Server started');
            })
        })
        .catch((err) => {
            console.log(err);
        });

app.post('/barang', async(req, res) => {
    const data = req.body;
    try{
        const barang = await db.Barang.create(data);
        res.send(barang);
    } catch(err){
        res.send(err);
    }
});

app.get('/barang', async(req, res) => {
    try{
        const barang = await db.Barang.findAll();
        res.send(barang);
    } catch(err){
        res.send(err);
    }
});

app.put('/barang/:id', async(req, res) => {
    const id = req.params.id;
    const data = req.body;

    try{
        const barang = await db.Barang.findByPk(id);
        if(!barang){
            return res.status(404).send({message: 'Barang tidak tersedia'});
        }
        await barang.update(data);
        res.send({message: "Barang berhasil diupdate", barang});
    } catch(err){
        res.status(500).send(err);
    }
});

app.delete('/barang/:id', async(req, res) => {
    const id = req.params.id;

    try{
        const barang = await db.Barang.findByPk(id);
        if(!barang){
            return res.status(404).send({message: 'Barang tidak tersedia'});
        }
        await barang.destroy();
        res.send({message: "Barang berhasil dihapus"});
    } catch(err){
        res.status(500).send(err);
    }
});
