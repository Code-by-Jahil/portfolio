import profileImg from './assets/Jahil.webp';
import hkLogo from './assets/hk_infosoft_logo.jpg';
import softcolonLogo from './assets/softcolon_logo.jpg';

export const portfolioData = {
  name: "Jahil Paghadal",
  role: "Software Developer",
  bio: "I build digital experiences that matter. Obsessed with performance, accessibility, and clean code.",
  about: "I am a passionate Software Developer with experience in building scalable web applications. My journey started with a curiosity for how things work on the internet, which led me to master technologies like DotNet Core, Angular, React, SQL Server and modern CSS frameworks. I thrive in collaborative environments and enjoy solving complex problems with clean, efficient code.",
  profileImage: profileImg,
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
