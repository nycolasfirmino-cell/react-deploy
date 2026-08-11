import React from 'react';

// --- Estrutura Principal de Rotas ---
function Inicio() {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow p-4 text-center">
                        <div className="card-body">
                            <h2 className="card-title text-primary mb-3"> Página Inicial </h2>
                            <p className="card-text fs-5"> Bem-vindo ao meu portfólio interativo desenvolvido com Vite e React! </p>
                            <div className="mt-4">
                                <span className="badge bg-primary me-2"> React </span>
                                <span className="badge bg-dark me-2"> Vite </span>
                                <span className="badge bg-info text-dark"> Bootstrap </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Inicio;