
import { Button } from "./Button"

interface Course {
    id: string;
    title: string;
    description: string;
    image: string;
    badge?: string;
    redirectUrl: string;
}

const EXISTING_COURSES_DATA: Course[] = [
    {
        id: "web-dev-cohort",
        title: "Full Stack Web Development (Cohort 2.0)",
        description: "Our complete web development course going from basic JavaScript to building high-scale production systems.",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
        badge: "Completed",
        redirectUrl: "https://100xdevs.com"
    },
    {
        id: "devops-cohort",
        title: "DevOps & Cloud Cohort",
        description: "Learn Docker, Kubernetes, CI/CD, Prometheus, Grafana, and automated cloud deployments on AWS.",
        image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=600&q=80",
        badge: "Completed",
        redirectUrl: "https://100xdevs.com"
    },
    {
        id: "web3-cohort",
        title: "Web3 & Solidity Cohort",
        description: "Build smart contracts, deploy decentralized finance (DeFi) apps, and learn Solana & Rust programming.",
        image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=600&q=80",
        badge: "Completed",
        redirectUrl: "https://100xdevs.com"
    }
];

export const ExestingCources = () => {
    const handleRedirect = (url: string) => {
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <section id="existing-courses" className="py-16 md:py-24 bg-white">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                        Our Existing Cohorts
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore our previously launched cohorts. Access lectures, assignments, and study materials immediately.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {EXISTING_COURSES_DATA.map((course) => (
                        <div 
                            key={course.id} 
                            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between"
                        >
                            <div>
                                <div className="relative h-48 w-full overflow-hidden">
                                    <img 
                                        src={course.image} 
                                        alt={course.title}
                                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                    {course.badge && (
                                        <span className="absolute top-4 right-4 bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                                            {course.badge}
                                        </span>
                                    )}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {course.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {course.description}
                                    </p>
                                </div>
                            </div>
                            <div className="p-6 pt-0 flex justify-center">
                                {/* Button redirects to other websites as configured */}
                                <Button onClick={() => handleRedirect(course.redirectUrl)}>
                                    Explore Course
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}