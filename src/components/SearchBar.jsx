import Button from './Button';
import Tooltip from './Tooltip';

function SearchBar({
  value,
  onChange,
  onSubmit,
  onClear,
  placeholder = 'Buscar exercício, músculo ou equipamento...',
  buttonLabel = 'Buscar',
}) {
  return (
    <form className="search-bar" onSubmit={onSubmit} role="search">
      <input
        type="search"
        className="search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && onClear && (
        <Tooltip text="Limpar texto da busca">
          <Button variant="ghost" size="sm" onClick={onClear} ariaLabel="Limpar busca">
            Limpar
          </Button>
        </Tooltip>
      )}
      <Button type="submit" variant="primary" size="md">
        {buttonLabel}
      </Button>
    </form>
  );
}

export default SearchBar;