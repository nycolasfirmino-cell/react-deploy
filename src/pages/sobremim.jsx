import React from 'react';

// --- Estrutura Principal de Rotas ---
function Sobre() {
  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow">

            <div className="card-body p-4 text-center">

              <h2 className="card-title text-success mb-4">
                Sobre Mim & Formação
              </h2>

              <p className="card-text fs-5">
                Estudante de desenvolvimento web focado
                em tecnologias frontend.
              </p>

              <div className="mt-4">

                <span className="badge bg-success me-2">
                  Frontend
                </span>

                <span className="badge bg-primary me-2">
                  React
                </span>

                <span className="badge bg-dark">
                  Vite
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Sobre;
