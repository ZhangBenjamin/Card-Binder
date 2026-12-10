import './BinderPage.css';

export default function BinderPage({ pageNumber, cards = [], onSlotClick }) {
  // Always render 9 pockets (indices 0 to 8) for a standard 3x3 binder page
  const slots = Array.from({ length: 9 }, (_, slotIndex) => {
    return cards.find((card) => card.slot === slotIndex) || null;
  });

  return (
    <div className="binder-wrapper">
      <div className="binder-page">
        {slots.map((card, index) => (
          <button
            key={index}
            type="button"
            className={`binder-slot ${card ? 'filled' : 'empty'}`}
            onClick={() => onSlotClick(index, card)}
            aria-label={card ? card.name : `Empty slot ${index + 1}`}
          >
            {card ? (
              <div className="card-container">
                <img
                  src={card.image}
                  alt={card.name}
                  className="card-image"
                  loading="lazy"
                />
                {card.status === 'wishlist' && (
                  <span className="status-badge">Wishlist</span>
                )}
              </div>
            ) : (
              <span className="empty-placeholder">+</span>
            )}
          </button>
        ))}
      </div>
      <div className="page-footer">Page {pageNumber}</div>
    </div>
  );
}