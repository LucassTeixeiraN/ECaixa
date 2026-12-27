import Header from '../../components/header/Header'
import FilterContainer from './filter-container/FilterContainer'
import Movimentations from './movimentations/Movimentations'

import './Lancamentos.css'

export default function Lancamentos() {
    return (
        <div className="lancamentos-page">
            <Header
                title='Lançamentos'
                desc='Consulte, filtre e gerencie todas as movimentações do caixa.'
                btnText='Novo Lançamento'
                btnHandle={() => { }}
            />

            <FilterContainer />

            <Movimentations />
        </div>
    )
}