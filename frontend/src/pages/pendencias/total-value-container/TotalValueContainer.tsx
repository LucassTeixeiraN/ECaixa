import { formatCurrency } from '../../../utils/formatCurrency'

import './TotalValueContainer.css'

interface TotalValueContainerProp {
    text: string,
    value: number,
    count: number,
    type: "A pagar" | "A receber",
}

export default function TotalValueContainer({ text, value, count, type }: TotalValueContainerProp) {

    return (
        <div className="total-value-container">
            <div className='left-content'>
                <p>{text}</p>
                <h1>{formatCurrency(value)}</h1>
            </div>
            <span className={`badge ${type === "A pagar" ? "badge-saida" : "badge-entrada"}`}>
                {type === "A pagar" ? `${count} contas` : `${count} valores`}
            </span>
        </div>
    )
}