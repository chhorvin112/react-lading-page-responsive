import { Button } from "../shared/Button"
import { Container } from "../shared/Container"
import { Paragraph } from "../shared/Paragraph"

export const CTA = () => {
    return(
        <section className="pb-20 relative">
            <Container>
                <div className="relative rounded-2xl overflow-hidden">
                    <div className="relative z-10 max-w-xl md:max-w-2xl mx-auto px-6 md:px-8 md:py-10 py-8 text-center">
                        <h1 className="text-heading-1 text-3xl sm:text-4xl md:text-5xl font-bold pb-10">
                            Quickly Start Your {" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                                own AI
                            </span> Business
                        </h1>
                        <Paragraph className="">
                            Leverage our AI-powered platform to revolutionize your digital 
                            marketing effort. Get data-driven insights and automation at your
                            fingertips.
                        </Paragraph>
                        <div className="mx-auto max-w-md sm:max-w-xl pt-10 dark:text-white">
                            <Button>
                                Get In Touch
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}