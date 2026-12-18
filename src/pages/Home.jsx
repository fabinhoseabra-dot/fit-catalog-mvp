import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ExerciseCard from '../components/ExerciseCard';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';
import FeedbackAlert from '../components/FeedbackAlert';

function Home({ exercises, loading, error, favorites, onToggleFavorite, onNotify }) {
  const [quickSearch, setQuickSearch] = useState('');
  const navigate = useNavigate();

  const muscleGroups = [...new Set(exercises.map((item) => item.muscleGroup))];
  const featuredExercises = exercises.filter((item) => item.featured).slice(0, 3);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = quickSearch.trim();
    if (!trimmed) {
      onNotify({
        type: 'warning',
        title: 'Campo vazio',
        message: 'Digite um termo ou abra o catálogo completo.',
      });
      return;
    }
    navigate(`/catalogo?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div className="container">
      <section className="hero">
        <span className="eyebrow">Guia prático de treino</span>
        <h1>Encontre exercícios e monte sua consulta rápida</h1>
        <p className="hero-subtitle">
          Busque por grupo muscular, nível ou equipamento, consulte o passo a passo de
          execução e salve seus exercícios favoritos no navegador.
        </p>

        <div className="hero-search">
          <SearchBar
            value={quickSearch}
            onChange={setQuickSearch}
            onSubmit={handleSearchSubmit}
            onClear={() => setQuickSearch('')}
            placeholder="Ex.: supino, costas, polia..."
            buttonLabel="Buscar"
          />
        </div>

        <div className="hero-actions">
          <Button variant="primary" onClick={() => navigate('/catalogo')}>
            Explorar catálogo
          </Button>
          <Tooltip text="Abre apenas os exercícios marcados com estrela">
            <Button
              variant="secondary"
              onClick={() => navigate('/catalogo?favoritos=1')}
            >
              Ver favoritos ({favorites.length})
            </Button>
          </Tooltip>
        </div>
      </section>

      <section className="stats-grid" aria-label="Resumo do catálogo">
        <div className="stat-card">
          <p className="stat-value">{exercises.length}</p>
          <p className="stat-label">Exercícios cadastrados no JSON local</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{muscleGroups.length}</p>
          <p className="stat-label">Grupos musculares organizados</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{favorites.length}</p>
          <p className="stat-label">Favoritos salvos localmente</p>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2>Acesso rápido por grupo muscular</h2>
        </div>
        <div className="chips-row">
          {muscleGroups.map((group) => (
            <button
              key={group}
              type="button"
              className="chip"
              onClick={() => navigate(`/catalogo?grupo=${encodeURIComponent(group)}`)}
            >
              {group}
            </button>
          ))}
        </div>
      </section>

      <section className="section-space">
        <div className="section-header">
          <h2>Destaques</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/catalogo')}>
            Ver todos
          </Button>
        </div>

        {loading && (
          <div className="loader-box">
            <div className="spinner" aria-hidden="true" />
            <p>Carregando exercícios...</p>
          </div>
        )}

        {!loading && error && (
          <FeedbackAlert type="error" title="Erro ao carregar" message={error} />
        )}

        {!loading && !error && (
          <div className="cards-grid">
            {featuredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isFavorite={favorites.includes(exercise.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;