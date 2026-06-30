import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Titleph } from "../shared/Title";
import { Service } from "../cards/Service"
import { services } from "../../utils/services-data";

export const Services = () => {
    return(
        <section id="services">
            {" "}
            <Container className="spaec-y-10 md:space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4 flex flex-col">
                    <Titleph>Our AI Services</Titleph>
                    <Paragraph>
                        Unlock the potential of advanced machine learning, natural language
                        proceesing, and predictive annalylics. Our Services include: 
                    </Paragraph>
                </div>

                <div className="grid mt-6  sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {services.map((service, key) => (
                        <Service 
                            key={key} 
                            title={service.title} 
                            description={service.description} 
                            icon={service.icon} />
                    ))}
                </div>
            </Container>
        </section>
    );
}