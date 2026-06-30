import { Container } from "../shared/Container";
import { Titleph } from "../shared/Title";

const logos = [
    "discord",
    "openai",
    "paypal",
    "slack",
    "spotify",
    "youtube",
];

export const Brands = () => {
    return(
        <section>
            {" "}
            <Container className="space-y-8">
                <div className="text-center max-w-3xl mx-auto">
                    <Titleph>
                        Trusted by Industry Leaders
                    </Titleph>
                </div>
                <div className="flex justify-center flex-wrap gap-4">
                    {logos.map((logo, key) => (
                        <div key={key} className="p-4 sm:p-6 rounded-xl bg-body border border-box-border group">
                            <img src={`src/assets/logos/${logo}.png`} alt={logo}
                            width="100"
                            height="60"
                            className="h-7 sm:h-10 w-auto ease-linear duration-200 grayscale bg-black group-hover:!grayscale-0 group-hover:scale-105"/>
                        </div>
                    ))}
                </div>
                
            </Container>
        </section>
    )
}