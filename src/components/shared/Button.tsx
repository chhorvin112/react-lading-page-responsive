interface ButtonProps{
    className?: string;
    children: React.ReactNode;
    onClink?: () => void;
}

export const Button = ({ onClink, children, className = "" } : ButtonProps ) => {
    return (
        <button onClick={onClink} className={`py-3 px-6 rounded-full outline-none cursor-pointer relative 
                                            overflow-hidden border border-transparent dark:bg-violet-600 ${className}`}>
            {children}
        </button>
    );
};