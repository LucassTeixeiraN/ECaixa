import { useState } from 'react'
import { Plus } from 'lucide-react'
import Header from '../../components/header/Header'
import FilterContainer from './filter-container/FilterContainer'
import Movimentations from './movimentations/Movimentations'
import NewMovimentationModal from './new-movimentation-modal/NewMovimentationModal'
import { type Movimentation } from '../../types/movimation'
import { movimentationMock } from '../../mocks/movimentations'

import './Lancamentos.css'

export default function Lancamentos() {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [movimentations, setMovimentations] = useState<Movimentation[]>(movimentationMock)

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
                btnIcon={Plus}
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