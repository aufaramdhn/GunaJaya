const Card = ({ children, className = "", onClick }) => (
    <div
        onClick={onClick}
        className={`bg-base-0 border border-border-200 rounded-xl ${className}`}
    >
        {children}
    </div>
);

const CardHeader = ({ children, className = "" }) => (
    <div
        className={
            className ||
            "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-4 sm:px-6 py-4 border-b border-border-200"
        }
    >
        {children}
    </div>
);

const CardBody = ({ children, className = "" }) => (
    <div className={className || "px-4 sm:px-6 py-5"}>{children}</div>
);

const CardFooter = ({ children, className = "" }) => (
    <div
        className={className || "px-4 sm:px-6 py-4 border-t border-border-200"}
    >
        {children}
    </div>
);

Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export default Card;
