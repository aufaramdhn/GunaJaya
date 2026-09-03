import React from "react";

const THEMES = {
    blue:    { icon: "text-blue-600",    bg: "bg-blue-50",    deco: "bg-blue-300"    },
    amber:   { icon: "text-amber-600",   bg: "bg-amber-50",   deco: "bg-amber-300"   },
    emerald: { icon: "text-emerald-600", bg: "bg-emerald-50", deco: "bg-emerald-300" },
    rose:    { icon: "text-rose-600",    bg: "bg-rose-50",    deco: "bg-rose-300"    },
    purple:  { icon: "text-purple-600",  bg: "bg-purple-50",  deco: "bg-purple-300"  },
    violet:  { icon: "text-violet-600",  bg: "bg-violet-50",  deco: "bg-violet-300"  },
};

export default function StatCard({ icon: Icon, label, value, description, color = "blue" }) {
    const t = THEMES[color] ?? THEMES.blue;

    return (
        <div className="relative rounded-2xl bg-base-0 border border-border-200 p-5 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 group">
            <div
                className={`absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-15 group-hover:opacity-25 transition-opacity duration-300 ${t.deco}`}
            />

            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.bg} mb-4 shrink-0`}>
                <Icon size={18} className={t.icon} />
            </div>

            <p className="text-xl min-[1080px]:text-[1.65rem] font-bold text-text-900 leading-tight tracking-tight">
                {value ?? "—"}
            </p>

            <p className="text-text-500 text-xs font-medium mt-1">{label}</p>

            {description && (
                <p className="text-text-400 text-[11px] mt-2 leading-relaxed">{description}</p>
            )}
        </div>
    );
}
