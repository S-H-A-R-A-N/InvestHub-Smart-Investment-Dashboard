import React from 'react';
import MarketNews from '../components/MarketNews';

export default function MarketNewsPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <MarketNews />
    </div>
  );
}
