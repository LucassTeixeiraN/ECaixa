import type { LucideIcon } from "lucide-react";
import Button from "../button/Button"
import './Header.css'

interface HeaderProps {
    title: string,
    desc: string,
    btnIcon?: LucideIcon,
    btnText?: string,
    btnHandle?: () => void,
}

export default function Header({ title, desc, btnIcon, btnText, btnHandle }: HeaderProps) {
    return (
        <div className="header">
            <div className="header-infos">
                <h1>{title}</h1>
                <p>{desc}</p>
            </div>
            {btnText &&
                <Button icon={btnIcon} text={btnText} handle={btnHandle} />
            }
        </div>
    )
}