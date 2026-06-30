import { Info } from "../cards/Info";
import { Container } from "../shared/Container";
import { Paragraph } from "../shared/Paragraph";
import { Titleph } from "../shared/Title";

export const AboutUs = () => {
    return(
        <section id="about-us">
            {" "}
            <Container className="flex flex-col md:flex-row items-center gap-10 lg:gap-12 ">
                <div className="w-full md:w-5/12 lg-w-1/2">
                    <div className="w-full h-90 sm:h-96 relative">
                        <img 
                            src="https://images.pexels.com/photos/8728381/pexels-photo-8728381.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                            alt="About Our Mission" 
                            className="w-full h-full object-cover rounded-2xl relative z-10 shadow-lg"
                            />
                    </div>
                </div>
                <div className="flex flex-col w-full md:w-7/12 lg:1/2">
                    <Titleph> About Our AI Solution</Titleph>
                    <Paragraph>
                        We are on a mission to empower businesses with transfomative AI
                        technology. Our team of experts combines industry-leading research
                        with invotive algorithms to deliver a platform that adapts to your
                        unique needs. Join us and lead the digial revolution in your industry
                    </Paragraph>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
                        <Info title="Mission" description="Our mission is to use AI for the of humanity and the planet.">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-4 h-4 sm:w-5 sm:h-5"
                                >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                                />
                            </svg>
                        </Info>
                        <Info title="Vision" description="Our sision is to drive businesses innovation amd growth.">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="30"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-4 h-4 sm:w-5 sm:h-5"
                                >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                                />
                            </svg>
                        </Info>
                    </div>
                </div>
            </Container>
        </section>
    );
}