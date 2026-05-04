'use client';

import { useEffect, useState } from 'react';
import ItemCard from '@/components/ItemCard';
import api from '@/lib/api';

export default function ItemsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/items')
      .then(res => {
        const d = res.data;
        const list = Array.isArray(d)
          ? d
          : (d.payload ?? d.data ?? d.items ?? []);
        setItems(Array.isArray(list) ? list : []);
      })
      .catch(() => setError('Could not load items. Make sure the backend is running on port 3000.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-[24px] font-bold leading-[1.25] text-midnight-ink">
        Available items
      </h1>

      {error && (
        <p className="mt-6 text-[14px] leading-[1.4] text-[#c0392b]">{error}</p>
      )}

      {loading && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-cloud-gray rounded-card p-[18px] animate-pulse">
              <div className="h-3.5 bg-frost-border rounded w-1/2 mb-3" />
              <div className="h-5 bg-frost-border rounded w-1/3" />
            </div>
          ))}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="mt-16 text-center">
          <p className="text-[16px] leading-[1.6] text-charcoal-text">
            No items have been added yet.
          </p>
          <p className="mt-1 text-[14px] leading-[1.4] text-subtle-ash">
            Items created via the API will appear here.
          </p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
