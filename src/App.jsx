import { useCallback, useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import FeedbackAlert from './components/FeedbackAlert';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ExerciseDetail from './pages/ExerciseDetail';
import NotFound from './pages/NotFound';
import exercisesData from './data/exercises.json';

const STORAGE_KEY = 'fitcatalog_favorites';

function loadSavedFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function App() {
  const location = useLocation();
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [favorites, setFavorites] = useState(loadSavedFavorites);
  const [feedback, setFeedback] = useState(null);

  const showFeedback = useCallback((alertData) => {
    setFeedback(alertData);
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      try {
        if (!Array.isArray(exercisesData)) {
          throw new Error('Formato inválido no arquivo de exercícios.');
        }
        setExercises(exercisesData);
      } catch (err) {
        setError(err.message || 'Erro ao ler os dados locais.');
      } finally {
        setLoading(false);
      }
    }, 450);

    return () => clearTimeout(timer);
  }, [reloadKey]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignora erro caso o armazenamento do navegador esteja bloqueado
    }
  }, [favorites]);

  useEffect(() => {
    if (!feedback) return undefined;
    const timer = setTimeout(() => setFeedback(null), 3500);
    return () => clearTimeout(timer);
  }, [feedback]);

  function handleToggleFavorite(exercise) {
    const exists = favorites.includes(exercise.id);
    if (exists) {
      setFavorites((prev) => prev.filter((item) => item !== exercise.id));
      showFeedback({
        type: 'warning',
        title: 'Removido dos favoritos',
        message: `${exercise.name} foi removido da sua lista.`,
      });
    } else {
      setFavorites((prev) => [...prev, exercise.id]);
      showFeedback({
        type: 'success',
        title: 'Salvo nos favoritos',
        message: `${exercise.name} foi adicionado à sua lista.`,
      });
    }
  }

  return (
    <div className="app-shell">
      <Header favoritesCount={favorites.length} />

      {feedback && (
        <div className="container toast-slot">
          <FeedbackAlert
            type={feedback.type}
            title={feedback.title}
            message={feedback.message}
            onClose={() => setFeedback(null)}
          />
        </div>
      )}

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                exercises={exercises}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onNotify={showFeedback}
              />
            }
          />
          <Route
            path="/catalogo"
            element={
              <Catalog
                exercises={exercises}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onRetry={() => setReloadKey((prev) => prev + 1)}
              />
            }
          />
          <Route
            path="/exercicio/:id"
            element={
              <ExerciseDetail
                exercises={exercises}
                loading={loading}
                error={error}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onNotify={showFeedback}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>FitCatalog — MVP Front-end Avançado (React + Vite)</span>
          <span className="route-pill">Rota atual: {location.pathname}</span>
        </div>
      </footer>
    </div>
  );
}

export default App;