import React from 'react';

import {
  HashRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

import Inicio from './pages/inicio';
import Sobre from './pages/sobremim';
import Contato from './pages/contato';
import Experiencia from './pages/experiencia';
import Projeto from './pages/projeto';

function App() {
  return (
    <Router>

      {/* Menu de navegação */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">

          <Link className="navbar-brand" to="/">
            Meu Currículo
          </Link>

          <div className="navbar-nav">

            <Link className="nav-link" to="/">
              Início
            </Link>

            <Link className="nav-link" to="/sobre">
              Sobre
            </Link>

            <Link className="nav-link" to="/contato">
              Contato
            </Link>

            <Link className="nav-link" to="/experiencia">
              Experiência
            </Link>

            <Link className="nav-link" to="/projeto">
              Projeto
            </Link>

          </div>
        </div>
      </nav>

      {/* Conteúdo das páginas */}
      <div className="container mt-4">

        <Routes>

          <Route
            path="/"
            element={<Inicio />}
          />

          <Route
            path="/sobre"
            element={<Sobre />}
          />

          <Route
            path="/contato"
            element={<Contato />}
          />

          <Route
            path="/experiencia"
            element={<Experiencia />}
          />

          <Route
            path="/projeto"
            element={<Projeto />}
          />

        </Routes>

      </div>

    </Router>
  );
}

export default App;