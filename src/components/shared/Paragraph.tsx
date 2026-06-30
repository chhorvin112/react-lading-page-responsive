
interface ParagraphProps{
    children: React.ReactNode;
    className?: string;
}

export const Paragraph = ({ children, className = "" } : ParagraphProps ) => {
    return (
        <span className={`text-heading-3 md:text-lg ${className}`}>
            {children}
        </span>
    );
};