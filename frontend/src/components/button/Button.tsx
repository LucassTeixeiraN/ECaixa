
import './Button.css'
import type { LucideIcon } from "lucide-react";

interface ButtonProp {
    icon?: LucideIcon
    text?: string,
    handle?: () => void,
}

export default function Button({ icon: Icon, text, handle }: ButtonProp) {
    return (
        <button className='button' onClick={handle}>
            <Icon size={17} strokeWidth={3} />
            {text}
        </button>
    )
}