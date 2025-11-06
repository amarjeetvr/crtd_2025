// reasonData.js
import { FaBox, FaGlobe, FaChartBar } from 'react-icons/fa';
import {Users,Globe,TrendingUp} from 'lucide-react'

export const reasonContent = {
    title: "Why Choose CRTD Technologies",
    subtitle: "We combine technology, industry expertise, and a network of global professionals to deliver the best talent solutions for your business.",
    cards: [
        {
            icon: Users,
            title: "Expert Team",
            description: "Our specialists bring years of industry experience to every recruitment challenge."
        },
        {
            icon: Globe,
            title: "Global Reach",
            description: "Access to a worldwide network of professionals across various industries and specializations."
        },
        {
            icon: TrendingUp,
            title: "Data-Driven Approach",
            description: "We use advanced analytics to match the right talent with the right opportunities."
        }
    ],
    cta: {
        heading: "Ready To Reinvent Your Hiring Journey?",
        description: "Whether you're looking to hire a few key professionals or manage a large-scale recruitment drive, our team is equipped to meet your needs with personalized and results-driven services.",
        buttonText: "Get Started Today"
    }
};
