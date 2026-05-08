import React, { useEffect, useState } from 'react'
import axios from 'axios'

export const Produtos = () => {

    const [produtos, setProdutos] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        buscarProdutos()
    }, [])

    

    return (
        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>
                    Produtos
                </h2>

                <span className="badge bg-primary fs-6">
                    {produtos.length} produtos
                </span>

            </div>

            {
                loading ? (
                    <div className="text-center mt-5">

                        <div
                            className="spinner-border text-primary"
                            role="status"
                        >
                            <span className="visually-hidden">
                                Loading...
                            </span>
                        </div>

                    </div>
                ) : (

                    <div className="table-responsive">

                        <table className="table table-hover table-bordered align-middle">

                            <thead className="table-dark">

                                <tr>
                                    <th>ID</th>
                                    <th>Imagem</th>
                                    <th>Nome</th>
                                    <th>Descrição</th>
                                    <th>Preço</th>
                                    <th>Estoque</th>
                                </tr>

                            </thead>

                            <tbody>

                                {
                                    produtos.map((produto) => (

                                        <tr key={produto.id}>

                                            <td>
                                                {produto.id}
                                            </td>

                                            <td>

                                                <img
                                                    src={produto.image_url}
                                                    alt={produto.nome}
                                                    className="img-thumbnail"
                                                    style={{
                                                        width: '80px',
                                                        height: '80px',
                                                        objectFit: 'cover'
                                                    }}
                                                />

                                            </td>

                                            <td className="fw-bold">
                                                {produto.nome}
                                            </td>

                                            <td>
                                                {produto.descricao}
                                            </td>

                                            <td className="text-success fw-bold">
                                                R$ {
                                                    Number(produto.preco)
                                                        .toFixed(2)
                                                }
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        produto.estoque > 20
                                                            ? 'badge bg-success'
                                                            : 'badge bg-warning text-dark'
                                                    }
                                                >
                                                    {produto.estoque}
                                                </span>

                                            </td>

                                        </tr>

                                    ))
                                }

                            </tbody>

                        </table>

                    </div>

                )
            }

        </div>
    )
}