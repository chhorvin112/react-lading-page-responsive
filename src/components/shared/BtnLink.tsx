interface BtnLinkProps{
    href: string;
    text: string;
    className?: string;
}

export const BtnLink = ({ href, text, className = "" } : BtnLinkProps ) => {
    return (
        <a href={href} className="py-3 px-6 rounded-full outline-none relative overflow-hidden dark:bg-violet-600 cursor-pointer hover:scale-105 transform transition-all duration-300">
            <span className="relative z-10 text-white ">
                {text}
            </span>
        </a>
    );
};