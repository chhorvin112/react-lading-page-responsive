import type React from "react";
import { Paragraph } from "../shared/Paragraph";

interface InfoProps{
    title: string;
    description: string;
    children?: React.ReactNode;
}

export const Info = ({ children, title, description }: InfoProps) => {
    return (
        <div className="p-5 md:p-6 lg:p-8 rounded-3xl border bg-box-bg border-box-border shadow-box-shadow shadow-lg relative overflow-hidden">
            <div className="rounded-xl bg-boby p-3 w-max relative text-heading-1">{children}</div>
            <h2 className="text-heading-2 w-max font-semibold md:text-xl relative"> {title}</h2>
            <Paragraph>
                {description}
            </Paragraph>
        </div>
    )
}