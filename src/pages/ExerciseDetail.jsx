import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import Tooltip from '../components/Tooltip';
import FeedbackAlert from '../components/FeedbackAlert';
import ExerciseCard from '../components/ExerciseCard';

const BANNER_CLASS = {
  Peito: 'banner-peito',
  Costas: 'banner-costas',
  Ombros: 'banner-ombros',
  Bíceps: 'banner-biceps',
  Tríceps: 'banner-triceps',
  Pernas: 'banner-pernas',
};

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function ExerciseDetail({
  exercises,
  loading,
  error,
  favorites,
  onToggleFavorite,
  onNotify,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const exercise = exercises.find((item) => item.id === id);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setTimerRunning(false);
    setSecondsLeft(exercise ? exercise.restSeconds : 60);
  }, [exercise]);

  useEffect(() => {
    if (!timerRunning) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  useEffect(() => {
    if (timerRunning && secondsLeft === 0) {
      setTimerRunning(false);
      onNotify({
        type: 'success',
        title: 'Descanso concluído',
        message: 'Hora de iniciar a próxima série.',
      });
      setSecondsLeft(exercise ? exercise.restSeconds : 60);
    }
  }, [timerRunning, secondsLeft, exercise, onNotify]);

  if (loading) {
    return (
      <div className="container">
        <div className="loader-box">
          <div className="spinner" aria-hidden="true" />
          <p>Carregando detalhes do exercício...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <FeedbackAlert type="error" title="Erro ao carregar" message={error} />
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="container">
        <FeedbackAlert
          type="error"
          title="Exercício não encontrado"
          message={`Não existe registro para o identificador "${id}".`}
        />
        <div className="state-actions">
          <Button variant="primary" onClick={() => navigate('/catalogo')}>
            Voltar ao catálogo
          </Button>
        </div>
      </div>
    );
  }

  const isFavorite = favorites.includes(exercise.id);
  const sameGroup = exercises.filter(
    (item) => item.muscleGroup === exercise.muscleGroup && item.id !== exercise.id
  );
  const related =
    sameGroup.length > 0
      ? sameGroup
      : exercises.filter((item) => item.id !== exercise.id).slice(0, 2);

  return (
    <div className="container">
      <Button variant="ghost" size="sm" onClick={() => navigate('/catalogo')}>
        ← Voltar ao catálogo
      </Button>

      <div className="detail-layout">
        <section className="panel">
          <div className={`detail-hero-banner ${BANNER_CLASS[exercise.muscleGroup] || 'banner-peito'}`}>
            <div>
              <span className="banner-tag">{exercise.muscleGroup}</span>
              <h1 style={{ marginTop: 8 }}>{exercise.name}</h1>
            </div>
            <Tooltip text={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}>
              <Button
                variant={isFavorite ? 'secondary' : 'primary'}
                size="sm"
                className={isFavorite ? 'btn-fav-active' : ''}
                onClick={() => onToggleFavorite(exercise)}
              >
                {isFavorite ? '★ Favoritado' : '☆ Favoritar'}
              </Button>
            </Tooltip>
          </div>

          <p className="muted">{exercise.shortDescription}</p>

          <div className="meta-pills">
            <span className="meta-pill"><strong>Nível:</strong> {exercise.difficulty}</span>
            <span className="meta-pill"><strong>Séries:</strong> {exercise.sets}</span>
            <span className="meta-pill"><strong>Equipamento:</strong> {exercise.equipment}</span>
          </div>

          <h2>Execução passo a passo</h2>
          <ol className="steps-list">
            {exercise.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>

          <FeedbackAlert type="info" title="Dica técnica" message={exercise.tip} />
        </section>

        <aside className="panel timer-box">
          <h2>Cronômetro de descanso</h2>
          <p className="muted">Tempo sugerido: {exercise.restSeconds} segundos</p>
          <p className="timer-display">{formatTime(secondsLeft)}</p>

          <div className="timer-actions">
            <Tooltip text="Inicia ou pausa a contagem regressiva">
              <Button
                variant="primary"
                onClick={() => setTimerRunning((prev) => !prev)}
              >
                {timerRunning ? 'Pausar' : 'Iniciar'}
              </Button>
            </Tooltip>
            <Button
              variant="secondary"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(exercise.restSeconds);
              }}
            >
              Zerar
            </Button>
          </div>
        </aside>
      </div>

      <section className="section-space">
        <div className="section-header">
          <h2>Exercícios relacionados</h2>
        </div>
        <div className="cards-grid">
          {related.map((item) => (
            <ExerciseCard
              key={item.id}
              exercise={item}
              isFavorite={favorites.includes(item.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ExerciseDetail;