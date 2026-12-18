import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import ExerciseCard from '../components/ExerciseCard';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';
import FeedbackAlert from '../components/FeedbackAlert';

const DIFFICULTIES = ['Todos', 'Iniciante', 'Intermediário', 'Avançado'];

function Catalog({ exercises, loading, error, favorites, onToggleFavorite, onRetry }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('Todos');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Todos');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const muscleGroups = ['Todos', ...new Set(exercises.map((item) => item.muscleGroup))];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearch(params.get('q') || '');
    setSelectedGroup(params.get('grupo') || 'Todos');
    setOnlyFavorites(params.get('favoritos') === '1');
  }, [location.search]);

  function updateQuery({ q = search, grupo = selectedGroup, fav = onlyFavorites }) {
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (grupo !== 'Todos') params.set('grupo', grupo);
    if (fav) params.set('favoritos', '1');
    const queryString = params.toString();
    navigate(queryString ? `/catalogo?${queryString}` : '/catalogo');
  }

  function handleClearFilters() {
    setSearch('');
    setSelectedGroup('Todos');
    setSelectedDifficulty('Todos');
    setOnlyFavorites(false);
    navigate('/catalogo');
  }

  const normalizedSearch = search.trim().toLowerCase();
  const filteredExercises = exercises.filter((item) => {
    const matchesSearch =
      !normalizedSearch ||
      item.name.toLowerCase().includes(normalizedSearch) ||
      item.muscleGroup.toLowerCase().includes(normalizedSearch) ||
      item.equipment.toLowerCase().includes(normalizedSearch) ||
      item.shortDescription.toLowerCase().includes(normalizedSearch);

    const matchesGroup = selectedGroup === 'Todos' || item.muscleGroup === selectedGroup;
    const matchesDifficulty =
      selectedDifficulty === 'Todos' || item.difficulty === selectedDifficulty;
    const matchesFavorite = !onlyFavorites || favorites.includes(item.id);

    return matchesSearch && matchesGroup && matchesDifficulty && matchesFavorite;
  });

  return (
    <div className="container">
      <div className="page-header">
        <h1>{onlyFavorites ? 'Seus Favoritos' : 'Catálogo de Exercícios'}</h1>
        <p className="muted">
          Use a busca e os filtros combinados para encontrar rapidamente o exercício desejado.
        </p>
      </div>

      <div className="filters-panel">
        <SearchBar
          value={search}
          onChange={setSearch}
          onSubmit={(e) => {
            e.preventDefault();
            updateQuery({ q: search });
          }}
          onClear={() => updateQuery({ q: '' })}
          placeholder="Buscar por nome, músculo ou equipamento..."
          buttonLabel="Filtrar"
        />

        <div className="chips-row" role="group" aria-label="Filtrar por grupo muscular">
          {muscleGroups.map((group) => (
            <button
              key={group}
              type="button"
              className={`chip ${selectedGroup === group ? 'active' : ''}`}
              onClick={() => updateQuery({ grupo: group })}
            >
              {group}
            </button>
          ))}
        </div>

        <div className="filters-row">
          <div className="filter-controls">
            <select
              className="select-input"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              aria-label="Filtrar por nível de dificuldade"
            >
              {DIFFICULTIES.map((level) => (
                <option key={level} value={level}>
                  {level === 'Todos' ? 'Todos os níveis' : level}
                </option>
              ))}
            </select>

            <Tooltip text="Mostrar somente exercícios salvos com estrela">
              <Button
                variant={onlyFavorites ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => updateQuery({ fav: !onlyFavorites })}
              >
                {onlyFavorites ? '★ Apenas favoritos' : '☆ Apenas favoritos'}
              </Button>
            </Tooltip>
          </div>

          <Button variant="ghost" size="sm" onClick={handleClearFilters}>
            Limpar filtros
          </Button>
        </div>
      </div>

      {loading && (
        <div className="loader-box">
          <div className="spinner" aria-hidden="true" />
          <p>Carregando dados do arquivo JSON...</p>
        </div>
      )}

      {!loading && error && (
        <div>
          <FeedbackAlert type="error" title="Falha no carregamento" message={error} />
          <div className="state-actions">
            <Button variant="primary" onClick={onRetry}>
              Tentar novamente
            </Button>
          </div>
        </div>
      )}

      {!loading && !error && filteredExercises.length === 0 && (
        <div>
          <FeedbackAlert
            type="warning"
            title="Nenhum item encontrado"
            message={
              onlyFavorites && favorites.length === 0
                ? 'Você ainda não favoritou nenhum exercício. Marque os itens desejados no catálogo.'
                : 'Nenhum exercício corresponde aos filtros aplicados.'
            }
          />
          <div className="state-actions">
            <Button variant="secondary" onClick={handleClearFilters}>
              Mostrar todos os exercícios
            </Button>
          </div>
        </div>
      )}

      {!loading && !error && filteredExercises.length > 0 && (
        <>
          <p className="muted" style={{ marginBottom: 14 }}>
            Exibindo {filteredExercises.length} de {exercises.length} exercícios
          </p>
          <div className="cards-grid">
            {filteredExercises.map((exercise) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                isFavorite={favorites.includes(exercise.id)}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Catalog;