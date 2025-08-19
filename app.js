const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    // res.send('Hello World!');
    // res.json({
    //     nama: 'sandhika',
    //     email: 'sandhika@gmail.com',
    //     noHp: "0812345678"
    // });
    res.sendFile('./index.html', { root: __dirname });
});

app.get('/about', (req, res) => {
    // res.send('ini adalah halaman about');
    res.sendFile('./about.html', { root: __dirname });
});

app.get('/contact', (req, res) => {
    // res.send('ini adalah halaman contact');
    res.sendFile('./contact.html', { root: __dirname });
});

app.get('/product/:id', (req, res) => {
    res.send(`product id : ${req.params.id} <br> category ${req.query.category}`);
});

//akan selalu dijalankan utk request apapun
//utk menangani halaman yg tdk ada
app.use('/', (req, res) => {
    res.status(404);
    res.send('<h1>404</h1>');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});















// const http = require('http');
// const fs = require('fs');
// const port = 3000;

// const renderHTML = (path, res) => {
//     fs.readFile(path, (err, data) => {
//         if (err) {
//             res.writeHead(404);
//             res.write('error: file not found');
//         } else {
//             res.write(data);
//         }
//         res.end();
//     });
// };

// http
//     .createServer((req, res) => {
//         res.writeHead(200, {
//             'Content-Type': 'text/html',
//         });

//         const url = req.url;

//         switch (url) {
//             case '/about':
//                 renderHTML('./about.html', res);
//                 break;
//             case '/contact':
//                 renderHTML('./contact.html', res);
//                 break;
//             default:
//                 renderHTML('./index.html', res);
//                 break;
//         }

//         // if (url === '/about') {
//         //     renderHTML('./about.html', res);
//         // } else if (url === '/contact') {
//         //     renderHTML('./contact.html', res);
//         // } else {
//         //     // res.write('hello world');
//         //     renderHTML('./index.html', res);
//         // }
//     })
//     .listen(port, () => {
//         console.log(`server is listening on port ${port}..`);
//     });