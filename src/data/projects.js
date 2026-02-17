export const projects = [
    {
        id: 1,
        title: "Smart Refrigerator",
        description: "An intelligent IoT-enabled refrigerator system that tracks inventory, suggests recipes based on available ingredients, and monitors food freshness using AI and sensor technology.",
        longDescription: "Developed a comprehensive smart refrigerator solution integrating IoT sensors, computer vision, and machine learning algorithms. The system automatically tracks food items, monitors expiration dates, and provides personalized recipe recommendations. Features include real-time inventory management, mobile app integration, and automated shopping list generation.",
        technologies: ["React", "Node.js", "Python", "TensorFlow", "Arduino", "MongoDB", "Socket.io"],
        category: "IoT & AI",
        features: [
            "Real-time food inventory tracking with image recognition",
            "Expiration date monitoring and alerts",
            "AI-powered recipe suggestions based on available ingredients",
            "Mobile app for remote monitoring and control",
            "Automated shopping list generation",
            "Energy consumption optimization"
        ],
        image: "smart-refrigerator.jpg",
        demoLink: "#",
        githubLink: "#",
        color: "purple"
    },
    {
        id: 2,
        title: "Luga-Suga Clothing brand",
        description: "A modern, fully responsive e-commerce website for a fashion brand featuring dynamic product galleries, shopping cart functionality, and seamless checkout experience.",
        longDescription: "Created a stunning e-commerce platform for a contemporary clothing brand with emphasis on visual storytelling and user experience. Implemented advanced filtering, product recommendations, size guides, and integrated payment gateway. The site features smooth animations, lazy loading, and optimized performance for mobile devices.",
        technologies: ["React", "Next.js", "Tailwind CSS", "Stripe", "Firebase", "Framer Motion"],
        category: "Web Development",
        features: [
            "Responsive product catalog with advanced filtering",
            "Interactive shopping cart and wishlist",
            "Secure payment integration with Stripe",
            "User authentication and profile management",
            "Order tracking and email notifications",
            "Admin dashboard for inventory management"
        ],
        image: "clothing-brand.jpg",
        demoLink: "#",
        githubLink: "#",
        color: "pink"
    },
    {
        id: 3,
        title: "Sign Language Translation",
        description: "A real-time sign language translation application using computer vision and deep learning to bridge communication gaps for the hearing-impaired community.",
        longDescription: "Built an innovative sign language recognition system leveraging MediaPipe for hand tracking and custom-trained neural networks for gesture classification. The application provides real-time translation of sign language gestures to text and speech, supporting multiple sign languages and achieving high accuracy rates.",
        technologies: ["Python", "TensorFlow", "OpenCV", "MediaPipe", "React", "Flask", "WebRTC"],
        category: "AI & ML",
        features: [
            "Real-time hand gesture recognition and tracking",
            "Support for multiple sign languages (ASL, ISL)",
            "Text-to-speech conversion for translated signs",
            "Custom model training interface",
            "Video recording and playback for learning",
            "High accuracy (~95%) gesture classification"
        ],
        image: "sign-language.jpg",
        demoLink: "#",
        githubLink: "#",
        color: "cyan"
    }
];

export const categories = [
    "All",
    "Web Development",
    "IoT & AI",
    "AI & ML"
];
