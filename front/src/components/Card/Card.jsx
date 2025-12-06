import React from 'react'
import './Card.css'

function Card({ backgroundImage, name, price, promo = 0 }) {
  const discounted = (price * (1 - promo / 100)).toFixed(2)

  return (
    <article className="card">
      <div
        className="card__bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
        role="img"
        aria-label={name}
      />

      <div className="card__body">
        <h3 className="card__title">{name}</h3>

        <div className="card__meta">
          {promo > 0 ? (
            <>
              <span className="card__price--old">{price.toFixed(2)}€</span>
              <span className="card__price">{discounted}€</span>
              <span className="card__badge">-{promo}%</span>
            </>
          ) : (
            <span className="card__price">{price.toFixed(2)}€</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default Card
