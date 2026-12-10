import { useState } from 'react';
import BinderPage from './components/BinderPage';

const MOCK_CARDS = [
  {
    id: 'base1-4',
    name: 'Charizard',
    image: 'https://assets.tcgdex.net/en/base/base1/4/high.webp',
    status: 'owned',
    page: 1,
    slot: 4, // Center pocket
  },
];

export default function App() {
  const [page, setPage] = useState(1);

  const handleSlotClick = (slotIndex, existingCard) => {
    if (existingCard) {
      alert(`Clicked ${existingCard.name} in slot ${slotIndex + 1}`);
    } else {
      alert(`Open search modal to add a card to page ${page}, slot ${slotIndex + 1}`);
    }
  };

  return (
    <main>
      <BinderPage
        pageNumber={page}
        cards={MOCK_CARDS.filter((c) => c.page === page)}
        onSlotClick={handleSlotClick}
      />
    </main>
  );
}