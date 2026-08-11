import React from 'react';


// --- Estrutura Principal de Rotas ---
function Projeto() {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-10">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h2 className="card-title text-primary mb-4"> Meu Projeto </h2>
                            <p className="card-text"> Este projeto foi desenvolvido utilizando React, Vite e Bootstrap. </p>
                            <div className="row mt-4"> <div className="col-md-6 mb-3"> <div className="card h-100 border-primary">
                                <div className="card-body"> <h5 className="card-title"> Projeto React </h5> <p className="card-text"> Portfólio interativo desenvolvido com React e React Router. </p>
                                    <span className="badge bg-primary"> React </span>
                                    <span className="badge bg-dark ms-2"> Vite </span>
                                    <span className="badge bg-info text-dark ms-2"> Bootstrap </span>
                                </div> </div> </div> <div className="col-md-6 mb-3">
                                    <div className="card h-100 border-success">
                                        <div className="card-body">
                                            <h5 className="card-title"> Tecnologias </h5>
                                            <p className="card-text"> Aplicação criada para apresentar minhas informações profissionais, experiências e projetos. </p>
                                            <button className="btn btn-success"> Ver projeto </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Projeto;