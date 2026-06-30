interface ContainerProps{
    children: React.ReactNode;
    className?: string;
}

export const Container = ({ children, className = "" } : ContainerProps ) => {
    return (
        <div className={`max-w-7xl mx-auto px-5 w-full sm:px-8 md:px-14 lg:px-5 ${className}`}>
            {children}
        </div>
    );
};