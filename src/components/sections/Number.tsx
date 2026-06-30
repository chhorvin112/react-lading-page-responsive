import { Container } from "../shared/Container"

export const Number = () => {
    return(
        <section className="relative mt-12 lg:mt-16">
            <Container className="flex justify-center align-center">
                <div className="mx-auto max-w-5xl lg:mx-0 p-5 sm:p-6 sm:py-8 rounded-3xl bg-box-bg border border-box-border
                                shadow-lg shadow-box-shadow md:divide-x divide-box-border grid grid-cols-2 md:grid-cols-4 
                                gap-2 lg:gap-0"   
                >
                    <div className="text-center px-5">
                        <h2 className="font-semibold text-lg sm:text-2xl md:text-4xl text-heading-1">100+</h2>
                        <p className="text-heading-3  mt-2">AI Models Implemented</p>
                    </div>
                    <div className="text-center px-5">
                        <h2 className="font-semibold text-lg sm:text-2xl md:text-4xl text-heading-1">250+</h2>
                        <p className="text-heading-3  mt-2">Enterprise Clients</p>
                    </div>
                    <div className="text-center px-5">
                        <h2 className="font-semibold text-lg sm:text-2xl md:text-4xl text-heading-1">99.9%</h2>
                        <p className="text-heading-3  mt-2">Uptime Guarantee</p>
                    </div>
                    <div className="text-center px-5">
                        <h2 className="font-semibold text-lg sm:text-2xl md:text-4xl text-heading-1">10+</h2>
                        <p className="text-heading-3  mt-2">Year of Innovation</p>
                    </div>
                </div>
            </Container>
        </section>
    )
}