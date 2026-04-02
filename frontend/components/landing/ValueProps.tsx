export default function ValueProps() {
    return (
        <section className="py-24 bg-gray-50">
            <div className="container px-4 mx-auto">
                <div className="mb-24 flex flex-col items-center">
                    <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl text-center mb-4">
                        The better solution to attract, screen, and manage talent in one tool
                    </h2>
                </div>

                {/* Value Prop 1 */}
                <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Post your job ad to hundreds of job boards. With a single click.</h3>
                        <p className="text-lg text-gray-600 mb-6">Spend less time publishing job ads and more time hiring great people. Automate the distribution of your listings to the most relevant platforms.</p>
                        <div className="grid grid-cols-2 gap-4">
                            {/* Badges/Icons placeholder */}
                            <div className="p-4 bg-white rounded shadow-sm">LinkedIn</div>
                            <div className="p-4 bg-white rounded shadow-sm">Indeed</div>
                            <div className="p-4 bg-white rounded shadow-sm">Xing</div>
                            <div className="p-4 bg-white rounded shadow-sm">Google Jobs</div>
                        </div>
                    </div>
                    <div className="flex-1 h-64 bg-gray-200 rounded-lg w-full"></div>
                </div>

                {/* Value Prop 2 */}
                <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-24">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Screen candidates fast and fair with your team.</h3>
                        <p className="text-lg text-gray-600 mb-6">Take the guesswork out of choosing the right hire by evaluating candidates efficiently, fairly, and collaboratively with your team.</p>
                    </div>
                    <div className="flex-1 h-64 bg-gray-200 rounded-lg w-full"></div>
                </div>

                {/* Value Prop 3 */}
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Manage everything in one Recruiter Dashboard.</h3>
                        <p className="text-lg text-gray-600 mb-6">From initial application to final offer, keep track of every candidate in a clean, intuitive pipeline view.</p>
                    </div>
                    <div className="flex-1 h-64 bg-gray-200 rounded-lg w-full"></div>
                </div>

            </div>
        </section>
    )
}
