
import { Button } from "./Button"

interface Course {
    id: string;
    title: string;
    description: string;
    image: string;
    badge?: string;
}

const NEW_COURSES_DATA: Course[] = [
    {
        id: "dsa",
        title: "Data Structures & Algorithms",
        description: "Master problem-solving using popular data structures and algorithms. Build a strong foundation for technical interviews.",
        image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=600&q=80",
        badge: "Most Requested"
    },
    {
        id: "webdev",
        title: "Full Stack Web Development",
        description: "Learn to build production-ready frontend and backend systems from scratch using the modern MERN / Next.js stack.",
        image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80",
        badge: "Bestseller"
    },
    {
        id: "web3",
        title: "Web3 & Blockchain Development",
        description: "Dive deep into Ethereum, smart contracts, Rust, Solana, and decentralized applications (dApps).",
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=600&q=80",
        badge: "Trending"
    },
    {
        id: "devops",
        title: "DevOps & Cloud Engineering",
        description: "Automate your infrastructure, set up robust CI/CD pipelines, and master Docker, Kubernetes, and AWS.",
        image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80",
        badge: "High Demand"
    },
    {
        id: "linux",
        title: "Linux & Systems Fundamentals",
        description: "Understand operating systems, terminal scripting, processes, scheduling, and networking fundamentals.",
        image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "ai-ml",
        title: "AI & Machine Learning Cohort",
        description: "Get started with Python, data modeling, deep learning, LLMs, and building AI-powered products.",
        image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80",
        badge: "New"
    }
];

export const NewCourses = () => {
    return (
        <section id="new-courses" className="py-16 md:py-24 bg-gray-50 border-b border-gray-100">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                        Upcoming Cohorts
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Be the first to know when these cohorts launch. Register now to secure early-bird pricing.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {NEW_COURSES_DATA.map((course) => (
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
                                        <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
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
                                <Button onClick={() => {}}>Pre Register</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}