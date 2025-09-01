// In-memory "database"
const users = [
    { username: 'user1', password: 'pass1' } // password in plain text for demo
];

const products = [
    { id: 1, name: 'Phone', description: 'Smartphone', price: 499, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600' },
    { id: 2, name: 'Headphones', description: 'Noise-cancelling', price: 99, image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?w=600' },
    { id: 3, name: 'Laptop', description: 'Gaming laptop', price: 1299, image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600' }
];

const carts = {}; // { username: [ { productId, quantity } ] }

module.exports = { users, products, carts };
