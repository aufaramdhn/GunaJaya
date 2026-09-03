const Table = ({ children, className = "" }) => (
    <div className={`w-full overflow-x-auto ${className}`}>
        <table className="w-full text-sm">{children}</table>
    </div>
);

const TableHead = ({ children }) => (
    <thead>
        <tr className="bg-base-100/70 border-b-2 border-border-200">{children}</tr>
    </thead>
);

const TableBody = ({ children }) => (
    <tbody className="divide-y divide-border-100/70">{children}</tbody>
);

const TableTh = ({ children, className = "" }) => {
    const hasAlign = /text-(center|right)/.test(className);
    return (
        <th
            className={`${hasAlign ? "" : "text-left"} px-5 py-3 text-text-400 font-bold text-[11px] uppercase tracking-wider whitespace-nowrap ${className}`}
        >
            {children}
        </th>
    );
};

const TableTr = ({ children, onClick, className = "" }) => (
    <tr
        onClick={onClick}
        className={`hover:bg-primary-50/25 transition-colors duration-100 group ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
        {children}
    </tr>
);

const TableTd = ({ children, className = "", ...props }) => {
    const hasAlign = /text-(center|right)/.test(className);
    return (
        <td className={`${hasAlign ? "" : "text-left"} px-5 py-3 text-text-800 whitespace-nowrap ${className}`} {...props}>
            {children}
        </td>
    );
};

const TableEmpty = ({ colSpan, message = "Tidak ada data" }) => (
    <tr>
        <td
            colSpan={colSpan}
            className="text-center py-12 text-text-400 text-sm"
        >
            {message}
        </td>
    </tr>
);

Table.Head = TableHead;
Table.Body = TableBody;
Table.Th = TableTh;
Table.Tr = TableTr;
Table.Td = TableTd;
Table.Empty = TableEmpty;

export default Table;
