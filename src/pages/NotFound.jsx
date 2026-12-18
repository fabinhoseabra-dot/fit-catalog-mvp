import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import FeedbackAlert from '../components/FeedbackAlert';

function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="container">
      <div className="not-found">
        <p className="not-found-code">404</p>
        <h1>Página não encontrada</h1>
        <FeedbackAlert
          type="error"
          title="Rota inexistente"
          message={`O endereço "${location.pathname}" não existe nesta aplicação.`}
        />
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Button variant="primary" onClick={() => navigate('/')}>
            Ir para o Início
          </Button>
          <Button variant="secondary" onClick={() => navigate('/catalogo')}>
            Abrir Catálogo
          </Button>
        </div>
      </div>
    </div>
  );
}

export default NotFound;