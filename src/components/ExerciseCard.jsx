import { useNavigate } from 'react-router-dom';
import Button from './Button';
import Tooltip from './Tooltip';

const BANNER_CLASS = {
  Peito: 'banner-peito',
  Costas: 'banner-costas',
  Ombros: 'banner-ombros',
  Bíceps: 'banner-biceps',
  Tríceps: 'banner-triceps',
  Pernas: 'banner-pernas',
};

function ExerciseCard({ exercise, isFavorite, onToggleFavorite }) {
  const navigate = useNavigate();
  const bannerClass = BANNER_CLASS[exercise.muscleGroup] || 'banner-peito';

  return (
    <article className="card">
      <div className={`card-banner ${bannerClass}`}>
        <span className="banner-tag">{exercise.muscleGroup}</span>
        <span className="banner-tag">{exercise.difficulty}</span>
        <svg
          className="banner-icon"
          width="54"
          height="54"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12" />
        </svg>
      </div>

      <div className="card-body">
        <p className="card-meta">{exercise.sets} · Descanso {exercise.restSeconds}s</p>
        <h3 className="card-title">{exercise.name}</h3>
        <p className="card-desc">{exercise.shortDescription}</p>

        <div className="card-actions">
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/exercicio/${exercise.id}`)}
          >
            Ver detalhes
          </Button>

          <Tooltip text={isFavorite ? 'Remover dos favoritos' : 'Salvar nos favoritos'}>
            <Button
              variant="ghost"
              size="sm"
              className={isFavorite ? 'btn-fav-active' : ''}
              onClick={() => onToggleFavorite(exercise)}
              ariaLabel={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            >
              {isFavorite ? '★ Salvo' : '☆ Favoritar'}
            </Button>
          </Tooltip>
        </div>
      </div>
    </article>
  );
}

export default ExerciseCard;