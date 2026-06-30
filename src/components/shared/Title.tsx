
interface TitlephProps{
    children: React.ReactNode;
}

export const Titleph = ({ children } : TitlephProps ) => {
    return (
        <span className={`text-heading-3 font-semibold text-2xl sm:text-3xl md:text-4xl`}>
            {children}
        </span>
    );
};