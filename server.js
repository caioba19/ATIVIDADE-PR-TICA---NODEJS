const express = require('express');
const req = require('express/lib/request');
const path = require('path');
const { get } = require('express/lib/response');
const { dirname } = require('path');
const PORT = 4000;
const app = express();

app.get('/',(req , res) =>{
    res.sendFile (path.join(__dirname, 'index.html'));
});

app.get('/sobre',(req , res) =>{
    res.sendFile (path.join(__dirname, 'sobre.html'));
});

app.get('/servicos',(req , res) =>{
    res.sendFile (path.join(__dirname, 'servicos.html'));
});

app.get('/contato',(req , res) =>{
    res.sendFile (path.join(__dirname, 'contato.html'));
});

app.get('/node',(req , res) =>{
    res.send('Bem vindo sua desgraça , vc chegou a desgraça do node.JS ❤️');
});

app.get('/caio',(req , res)=>{
    res.send('Bem vindo caio seu gostoso, vc chegou na merda do servido do Node.JS ❤️')
})


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});