import { useState } from 'react'
import Header from '../../components/header/Header'
import FilterContainer from './filter-container/FilterContainer'
import Movimentations, { type Movimentation } from './movimentations/Movimentations'
import NewMovimentationModal from './new-movimentation-modal/NewMovimentationModal'

import './Lancamentos.css'

const initialMovimentations: Movimentation[] = [
    {
        id: 1,
        data: '28/12/2026',
        descricao: 'Venda de produtos',
        categoria: 'Vendas',
        tipo: 'Entrada',
        pagamento: 'PIX',
        status: 'Pago',
        valor: 1250.0,
    },
    {
        id: 2,
        data: '27/12/2026',
        descricao: 'Conta de energia',
        categoria: 'Despesas Fixas',
        tipo: 'Saída',
        pagamento: 'Boleto',
        status: 'Pendente',
        valor: 340.5,
    },
]

export default function Lancamentos() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [movimentations, setMovimentations] = useState<Movimentation[]>(initialMovimentations)

    const handleAddMovimentation = (newItem: Omit<Movimentation, 'id'>) => {
        setMovimentations((prev) => [
            { ...newItem, id: Date.now() },
            ...prev,
        ])
    }

    return (
        <div className="lancamentos-page">
            <Header
                title='Lançamentos'
                desc='Consulte, filtre e gerencie todas as movimentações do caixa.'
                btnText='Novo Lançamento'
                btnHandle={() => setIsModalOpen(true)}
            />

            <FilterContainer />

            <Movimentations data={movimentations} />

            <NewMovimentationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleAddMovimentation}
            />
        </div>
    )
}