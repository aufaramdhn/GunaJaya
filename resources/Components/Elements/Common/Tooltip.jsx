import { useState } from "react";

const BG = "var(--color-text-900)";
const FG = "var(--color-base-0)";

const POSITIONS = {
    top: {
        wrapper: "absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2",
        arrow: {
            className: "absolute top-full left-1/2 -translate-x-1/2 w-0 h-0",
            style: {
                borderLeft: "4px solid transparent",
                borderRight: "4px solid transparent",
                borderTop: `4px solid ${BG}`,
            },
        },
    },
    right: {
        wrapper: "absolute z-50 left-full top-1/2 -translate-y-1/2 ml-2",
        arrow: {
            className: "absolute right-full top-1/2 -translate-y-1/2 w-0 h-0",
            style: {
                borderTop: "4px solid transparent",
                borderBottom: "4px solid transparent",
                borderRight: `4px solid ${BG}`,
            },
        },
    },
};

export default function Tooltip({ content, children, side = "top", className = "" }) {
    const [visible, setVisible] = useState(false);
    const pos = POSITIONS[side] ?? POSITIONS.top;

    return (
        <div
            className={`relative inline-flex ${className}`}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            {children}
            {visible && (
                <div
                    role="tooltip"
                    className={`${pos.wrapper} px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shadow-lg pointer-events-none`}
                    style={{ background: BG, color: FG }}
                >
                    {content}
                    <span
                        className={pos.arrow.className}
                        style={pos.arrow.style}
                    />
                </div>
            )}
        </div>
    );
}
