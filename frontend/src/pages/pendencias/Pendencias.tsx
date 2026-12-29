import { useState } from 'react'
import { Plus } from 'lucide-react'

import Header from '../../components/header/Header'
import TotalValueContainer from './total-value-container/TotalValueContainer'
import PendenciesTable from './pendencies-table/PendenciesTable'
import NewPendencyModal from './new-pendency-modal/NewPendencyModal'
import PendencyDetailsModal from './pendency-details-modal/PendencyDetailsModal'
import { pendenciesMock } from '../../mocks/pendencies'
import type { Pendency } from '../../types/pendency'

import './Pendencias.css'

export default function Pendencias() {
    const [pendencies, setPendencies] = useState<Pendency[]>(pendenciesMock)
    const [isNewModalOpen, setIsNewModalOpen] = useState(false)
    const [selectedPendency, setSelectedPendency] = useState<Pendency | null>(null)

    const aPagar = pendencies.filter((p) => p.tipo === 'A pagar' && p.status === 'Pendente')
    const aReceber = pendencies.filter((p) => p.tipo === 'A receber' && p.status === 'Pendente')

    const totalAPagar = aPagar.reduce((acc, item) => acc + item.valor, 0)
    const totalAReceber = aReceber.reduce((acc, item) => acc + item.valor, 0)

    const handleAddPendency = (newItem: Omit<Pendency, 'id'>) => {
        setPendencies((prev) => [{ ...newItem, id: Date.now() }, ...prev])
    }

    const handleUpdatePendency = (updated: Pendency) => {
        setPendencies((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
        )
    }

    const handleDeletePendency = (id: number) => {
        setPendencies((prev) => prev.filter((item) => item.id !== id))
    }

    return (
        <div className='pendencias-page'>
            <Header
                title='Contas pendentes'
                desc='Acompanhe valores que ainda precisam ser pagos ou recebidos'
                btnIcon={Plus}
                btnText='Nova pendência'
                btnHandle={() => setIsNewModalOpen(true)}
            />
            <div className="total-values">
                <TotalValueContainer
                    text='Total a pagar'
                    value={totalAPagar}
                    count={aPagar.length}
                    type='A pagar'
                />

                <TotalValueContainer
                    text='Total a receber'
                    value={totalAReceber}
                    count={aReceber.length}
                    type='A receber'
                />
            </div>

            <PendenciesTable data={pendencies} onDetails={setSelectedPendency} />

            <NewPendencyModal
                isOpen={isNewModalOpen}
                onClose={() => setIsNewModalOpen(false)}
                onSave={handleAddPendency}
            />

            <PendencyDetailsModal
                pendency={selectedPendency}
                onClose={() => setSelectedPendency(null)}
                onUpdate={handleUpdatePendency}
                onDelete={handleDeletePendency}
            />
        </div>
    )
}