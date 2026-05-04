function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export default function ItemCard({ item }) {
  const inStock = item.stock > 0;

  return (
    <div
      className={`bg-cloud-gray rounded-card p-[18px] shadow-sm flex flex-col gap-3 transition-shadow duration-150 hover:shadow-md ${
        !inStock ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-[15px] font-semibold text-midnight-ink leading-[1.3]">
          {item.name}
        </p>
        <span
          className={`shrink-0 text-[13px] leading-[1.4] px-2 py-0.5 rounded-hero font-semibold ${
            inStock
              ? 'bg-[#e8f0fe] text-ocean-blue'
              : 'bg-frost-border text-subtle-ash'
          }`}
        >
          {inStock ? `${item.stock} left` : 'Out of stock'}
        </span>
      </div>

      <p className="text-[24px] font-bold text-midnight-ink leading-[1.25]">
        {formatRupiah(item.price)}
      </p>
    </div>
  );
}
