import type { PortfolioData } from './types';

export const INITIAL_PORTFOLIO_DATA: PortfolioData = {
  personalInfo: {
    name: "Your Name",
    title: "Your Professional Title",
    email: "your.email@example.com",
    phone: "123-456-7890",
    linkedin: "",
    github: "",
    website: "",
    summary: "A brief professional summary about you. Detail your experience, skills, and career goals here."
  },
  experience: [
    {
      id: "exp1",
      role: "Software Engineer",
      company: "Tech Corp",
      startDate: "Jan 2022",
      endDate: "Present",
      description: "• Developed and maintained web applications using React and Node.js.\n• Collaborated with cross-functional teams to deliver high-quality software."
    }
  ],
  education: [
    {
      id: "edu1",
      institution: "University of Technology",
      degree: "B.S. in Computer Science",
      startDate: "Sep 2018",
      endDate: "Dec 2021"
    }
  ],
  projects: [
    {
      id: "proj1",
      name: "Personal Portfolio Website",
      description: "A responsive portfolio website to showcase my projects and skills.",
      technologies: "React, TypeScript, Tailwind CSS",
      link: ""
    }
  ],
  skills: ["JavaScript", "React", "TypeScript", "Node.js", "HTML", "CSS", "Tailwind CSS"]
};