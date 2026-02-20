import productsData from '../../data/products.json';

export default function handler(req, res) {
    const { q } = req.query;

    if (req.method !== 'GET') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    let products = [...productsData.products];

    // Handle search query
    if (q) {
        const searchKeyword = q.toLowerCase();
        products = products.filter(
            (product) =>
                product.title.toLowerCase().includes(searchKeyword) ||
                product.description.toLowerCase().includes(searchKeyword)
        );
    }

    res.status(200).json({ products });
}
