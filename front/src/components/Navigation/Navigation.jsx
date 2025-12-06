import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navigation.css'

function Navigation({ cartCount = 0 }) {
	return (
		<header className="nav">
			<div className="nav__left">
				<NavLink to="/" className="nav__logo">Honey</NavLink>
			</div>

			<nav className="nav__center">
                <div className="nav__spacer" >
				<NavLink to="/" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')} end>Accueil</NavLink>
				<NavLink to="/browse" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')}>Parcourir</NavLink>
				<NavLink to="/deals" className={({isActive}) => 'nav__link' + (isActive ? ' nav__link--active' : '')}>Promos</NavLink>
                </div>

			</nav>

			<div className="nav__right">
				<div className="nav__search">
					<button className="nav__search-button" aria-label="Recherche">
						<svg className="nav__search-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
						<path d="M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm8.707 18.293-4.387-4.387A9.969 9.969 0 0 0 20 10a10 10 0 1 0-10 10 9.969 9.969 0 0 0 5.906-1.68l4.387 4.387a1 1 0 0 0 1.414-1.414z" />
						</svg>
					</button>
				</div>

				<NavLink to="/cart" className="nav__cart" aria-label="Panier">
					<svg className="nav__cart-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
						<path d="M7 4h-2l-1 2h2l2.6 7.6c.2.6.8 1 1.4 1h7v-2h-6.4l-.6-1.6h6.9c.5 0 .9-.3 1.1-.8l1.7-5.2-1.9-.6L16 8H9.2L7 4zM7 20a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
					</svg>
					{cartCount > 0 && <span className="nav__cart-count">{cartCount}</span>}
				</NavLink>
			</div>
		</header>
	)
}

export default Navigation

