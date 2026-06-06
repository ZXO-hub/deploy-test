import { Button } from "./Button"

export const Hero = () => {
    const handleScrollToCourses = () => {
        const element = document.getElementById("new-courses");
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="bg-white py-16 md:py-24 border-b border-gray-100">
            <div className="max-w-screen-xl mx-auto px-4 flex flex-col items-center text-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
                    Welcome to <span className="text-blue-500">100xDevs</span>
                </h1>
                
                <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-8 leading-relaxed">
                    Learn from the best in the industry. cohort-based classes on Web Development, DevOps, System Design, Web3, and more.
                </p>
                
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    <Button onClick={handleScrollToCourses}>Explore Courses</Button>
                </div>

                <div className="w-full max-w-4xl px-2 md:px-0">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-50">
                        {/* Replace the src with your actual YouTube embed link when ready */}
                        <iframe 
                            className="absolute inset-0 w-full h-full"
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                            title="100xDevs Introduction Video" 
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    )
}