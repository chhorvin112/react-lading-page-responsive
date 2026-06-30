import type React from "react";
import { Paragraph } from "../shared/Paragraph";

interface ServiceProps{
    title: string;
    description: string;
    icon: React.ReactNode;
}

export const Service = ({ title, description, icon }: ServiceProps) => {
    return(
        <div className="p-5 md:p-6 lg:p-8 rounded-3xl border bg-box-bg border-box-border shadow-box-shadow shadow-lg relative overflow-hidden">
            <div className="rounded-xl p-3 bg-boby w-max text-heading-1 relative">
                {icon}
            </div>
            <div className="mt-6 space-y-4 relative">
                    <h2 className="text-lg md:text-xl font-semibold text-heading-2">{title}</h2>
                    <Paragraph className="">
                        {description}
                    </Paragraph>
                </div>
        </div>
    );
}