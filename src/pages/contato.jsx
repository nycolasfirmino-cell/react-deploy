import React from 'react';
// --- Componentes das Páginas (Seções do Currículo) ---


// --- Estrutura Principal de Rotas ---
function Contato() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body text-center">
              <h2 className="card-title text-info mb-4"> Contato
              </h2>
              <p className="card-text fs-5"> Entre em contato comigo através do e-mail: </p>
              <a href="mailto:aluno@email.com" className="btn btn-info text-white" > aluno@email.com </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contato;