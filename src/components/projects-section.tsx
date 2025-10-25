import React from "react";
import Image from "next/image";
import Link from "next/link";
import SlideUp from "./slide-up";
import { BsGithub, BsArrowUpRightSquare } from "react-icons/bs";

const projects = [
  {
    name: "YC Directory",
    description:
      "YC Directory is a Next.js 15 platform designed for entrepreneurs to submit startup ideas for virtual pitch competitions, browse other pitches, and gain exposure through a clean and minimalistic design.",
    image: "/yc-directory-banner.png",
    github: "https://github.com/jacob832/yc_directory",
    link: "https://yc-directory-ochre-psi.vercel.app/",
  },
  {
    name: "Horizon",
    description:
      "Banking System built using Next.js and designed with a focus on secure, real-time transactions and robust user data protection.",
    image: "/banking-system.jpg",
    github: "https://github.com/jacob832/banking-system",
    link: "",
  },
  {
    name: "BookWise",
    description:
      "Inspired by the inefficiencies in traditional library systems, this project aims to simplify book management and enhance the student experience with real-time access and automation.",
    image: "/Capture.PNG",
    github: "https://github.com/jacob832/university-library",
    link: "https://university-library-seven-opal.vercel.app/",
  },
  {
    name: "CarePulse",
    description:
      "A web-based platform that allows patients to easily book appointments with doctors, manage schedules, and receive automated SMS notifications for confirmations and reminders. Built with a focus on efficiency and user-friendly experience for both patients and medical staff.",
    image: "/carepulse.PNG",
    github: "https://github.com/jacob832/healthcare-management",
    link: "https://healthcare-management-brown.vercel.app/",
  },
  {
    name: "Meet.AI",
    description:
      "A SaaS AI agent platform that lets users have real-time voice conversations with AI agents, get instant summaries of their calls, and continue chatting through text. Built to boost productivity and make communication seamless and efficient.",
    image: "/meetaijpg.jpg",
    github: "https://github.com/jacob832/meetai",
    link: "",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects">
      <h1 className="my-10 text-center font-bold text-4xl">
        Projects
        <hr className="w-6 h-1 mx-auto my-4 bg-teal-500 border-0 rounded"></hr>
      </h1>

      <div className="flex flex-col space-y-28">
        {projects.map((project, idx) => {
          return (
            <div key={idx}>
              <SlideUp offset="-300px 0px -300px 0px">
                <div className="flex flex-col  animate-slideUpCubiBezier animation-delay-2 md:flex-row md:space-x-12">
                  <div className=" md:w-1/2">
                    <Link href={project.link}>
                      <Image
                        src={project.image}
                        alt=""
                        width={1000}
                        height={1000}
                        className="rounded-xl shadow-xl hover:opacity-70"
                      />
                    </Link>
                  </div>
                  <div className="mt-8 md:w-1/2">
                    <h1 className="text-4xl font-bold mb-6">{project.name}</h1>
                    <p className="text-xl leading-7 mb-4 text-neutral-600 dark:text-neutral-400">
                      {project.description}
                    </p>
                    <div className="flex flex-row align-bottom space-x-4">
                      <Link href={project.github} target="_blank">
                        <BsGithub
                          size={30}
                          className="hover:-translate-y-1 transition-transform cursor-pointer"
                        />
                      </Link>
                      {project.link && (
                        <Link href={project.link} target="_blank">
                          <BsArrowUpRightSquare
                            size={30}
                            className="hover:-translate-y-1 transition-transform cursor-pointer"
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </SlideUp>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;
