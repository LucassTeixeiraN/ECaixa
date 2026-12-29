import "./SidebarItem.css";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router";

interface SidebarItemProps {
    icon: LucideIcon,
    text: string,
    path: string,
}

export default function SidebarItem({ icon: Icon, text, path }: SidebarItemProps) {
    return (
        <Link to={path}>
            <div className="sidebar-item">
                <Icon size={20} />
                <p>{text}</p>
            </div>
        </Link>
    )
}