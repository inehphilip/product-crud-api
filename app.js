const express = require('express');
const app = express();
app.use(express.json());

const products = [];

app.post('/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const Id = Number(req.params.id);
    const product = products.find(p => p.id === Id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    } 
    res.json(product);
});

app.put('/products/:id', (req, res) => {
    const Id = Number(req.params.id);
    const product = products.find(p => p.id === Id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    product.name = req.body.name || product.name;
    product.price = req.body.price || product.price;

    res.json(product);
});

app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(index, 1);
    res.json({ message: 'Product deleted' });
});

const PORT = 3000;


app.listen(PORT, () => {
    console.log('Server is running on port ${PORT} ');
});