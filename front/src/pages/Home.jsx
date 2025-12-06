import React, { useState, useEffect } from 'react';
import './Home.css';
import Navigation from '../components/Navigation/Navigation.jsx';
import Card from '../components/Card/Card.jsx';
import fallbackData from '../../data/mock.json';

const Home = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      try {
        // try to fetch from the dev server (served at /data/mock.json)
        const res = await fetch('/data/mock.json');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        if (mounted) setGames(data);
      } catch (err) {
        // fallback to the local import if fetch fails
        if (mounted) setGames(fallbackData);
        console.warn('Fetch failed, using fallback mock data.', err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <Navigation />
      <main className="home">
        {loading && <p>Chargement des jeux...</p>}
        {error && <p className="error">Erreur: {String(error)}</p>}

        <div className="home__content">
          {games.map((g) => (
            <Card
              key={g.id}
              backgroundImage={g.backgroundImage}
              name={g.name}
              price={g.initialPrice}
              promo={g.discountPercentage}
            />
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;