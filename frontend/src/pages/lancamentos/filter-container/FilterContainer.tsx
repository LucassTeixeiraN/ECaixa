import './FilterContainer.css'

export default function FilterContainer() {
    return (
        <div className="filter-container">
            <label>Buscar lançamento
                <input type="text" placeholder='Descrição ou categoria' id='filter-search' />
            </label>

            <label>Tipo
                <select id="select-type-filter">
                    <option value="TODOS">Todos os tipos</option>
                </select>
            </label>

            <label>Categoria
                <select id="select-category-filter">
                    <option value="TODAS">Todas as categorias</option>
                </select>
            </label>

            <label>Período
                <select id="select-type-filter">
                    <option value="SEMESTRE">Este semestre</option>
                    <option value="TRIMESTRE">Este trimestre</option>
                    <option value="MES">Este mês</option>
                    <option value="SEMANA">Esta semana</option>
                    <option value="HOJE">Hoje</option>
                </select>
            </label>

            <button className='apply-filter-btn'>Aplicar filtros</button>
        </div>
    )
}