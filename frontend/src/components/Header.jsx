function Header({ onAddClick, isFormOpen }) {
  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">JobTrack</h1>
        <p className="app-subtitle">
          Keep track of your internship and software engineering job applications
        </p>
      </div>

      <button type="button" className="btn btn-primary" onClick={onAddClick}>
        {isFormOpen ? 'Close Form' : '+ Add Application'}
      </button>
    </header>
  );
}

export default Header;
