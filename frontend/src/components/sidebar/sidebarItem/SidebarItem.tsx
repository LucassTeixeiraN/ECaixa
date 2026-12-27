import "./SidebarItem.css";
import type { LucideIcon } from "lucide-react";

interface SidebarItemProps {
    icon: LucideIcon,
    text: string,
}

export default function SidebarItem({ icon: Icon, text }: SidebarItemProps) {
    return (
        <div className="sidebar-item">
            <Icon size={20} />
            <p>{text}</p>
        </div>
    )
}