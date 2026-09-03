import React from "react";
import { Package, Layers, Paintbrush, Hammer, Minus } from "lucide-react";

const CategoryIcon = ({ category = "", size = 20, className = "" }) => {
    // Handle both string and object (relation) from backend
    const categoryName = typeof category === "object" ? category?.name : category;
    const cat = (categoryName ?? "").toLowerCase();
    const cls = className || "text-slate-300 transition-colors";

    if (cat.includes("semen")) return <Layers size={size} className={cls} />;
    if (cat.includes("besi")) return <Minus size={size} className={cls} />;
    if (cat.includes("cat")) return <Paintbrush size={size} className={cls} />;
    if (cat.includes("kayu")) return <Package size={size} className={cls} />;
    if (cat.includes("paku")) return <Hammer size={size} className={cls} />;

    return <Package size={size} className={cls} />;
};

export default CategoryIcon;
