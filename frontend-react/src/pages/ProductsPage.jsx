import { useState } from 'react';
import ProductCard from '../components/ProductCard';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const products = [
    { id: 1, name: 'Mechanical Keyboard', price: 3499, category: 'Tech', description: 'RGB backlit tactile switches.' },
    { id: 2, name: 'Wireless Mouse', price: 1299, category: 'Tech', description: 'Ergonomic 2.4GHz optical mouse.' },
    { id: 3, name: 'Laptop Stand', price: 899, category: 'Accessories', description: 'Adjustable aluminum desk stand.' },
  ];
  const filtered = selectedCategory === 'All' ? products : products.filter((p) => p.category === selectedCategory);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Product Catalog (Props & State)</h2>
      <div style={{ marginBottom: '16px', display: 'flex', gap: '8px' }}>
        {['All', 'Tech', 'Accessories'].map((cat) => (
          <button key={cat} onClick={() => setSelectedCategory(cat)}>{cat}</button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        {filtered.map((item) => (
          <ProductCard key={item.id} name={item.name} price={item.price} description={item.description} />
        ))}
      </div>
    </div>
  );
}
