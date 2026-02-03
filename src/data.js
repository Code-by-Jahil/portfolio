import profileImg from './assets/Jahil.webp';
import hkLogo from './assets/hk_infosoft_logo.jpg';
import softcolonLogo from './assets/softcolon_logo.jpg';

export const portfolioData = {
  name: "Jahil Paghadal",
  role: "Full Stack Developer",
  bio: "I build digital experiences that matter. Obsessed with performance, accessibility, and clean code.",
  profileImage: profileImg,
  projects: [
    {
      id: 1,
      title: "Neon Commerce",
      category: "E-Commerce",
      description: "A futuristic shopping experience built with Next.js and WebGL.",
      image: "https://images.unsplash.com/photo-1557821552-17105176b54c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Task Flow",
      category: "Productivity",
      description: "AI-powered project management tool for remote teams.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Zen Notes",
      category: "Mobile App",
      description: "Distraction-free writing app with seamless cloud sync.",
      image: "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?q=80&w=1000&auto=format&fit=crop"
    }
  ],
  experience: [
    {
      id: 1,
      company: "HK Infosoft",
      role: "Software Developer",
      duration: "Present",
      description: "Currently working on full-stack web applications and optimizing system performance.",
      logo: hkLogo
    },
    {
      id: 2,
      company: "Softcolon Technology Pvt Ltd",
      role: "Junior Developer",
      duration: "1.2 Years",
      description: "Contributed to scalable React applications with responsive UIs, state management via Redux/Context API, and optimized component libraries.",
      logo: softcolonLogo
    }
  ],
  skills: ["Dot net Core", "Angular", "SQL Server", "React", "Html", "CSS", "Bootstrap", "Tailwind CSS", "TypeScript",],
  social: {
    github: "https://github.com/Code-by-Jahil",
    linkedin: "https://www.linkedin.com/in/paghadal-jahil",
    email: "jahilvpaghadal@gmail.com",
    phone: "+91 76004 42885"
  }
};
