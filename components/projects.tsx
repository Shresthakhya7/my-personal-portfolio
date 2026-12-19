"use client"

import { Github, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Projects() {
  const projects = [
    {
      title: 'ShopEase',
      description: 'A full-stack e-commerce platform that allows users to browse products, manage shopping carts, place orders, make payments through eSewa or cash on delivery, and manage products, customers, and deliveries through role-based dashboards.',
      tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs'],
      image: '/shopease.png',
      github: 'https://github.com/Shresthakhya7/shopease-frontend',
      live: 'https://shopease-frontend-sand.vercel.app/',
    },
    {
      title: 'Booking System Dashboard',
      description: 'A modern Next.js + TypeScript service-booking marketplace for browsing services, checking availability, scheduling appointments, and managing bookings through a mock API.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'React Hooks', 'Mock API'],
      image: '/booking.png',
      github: 'https://github.com/Shresthakhya7/booking-system',
      live: 'https://bookingmarketplace.netlify.app/',
    },
    {
      title: 'User Tasks Dashboard',
      description: 'A modern Next.js + TypeScript dashboard for managing and visualizing user data with inline editing, validation, and real-time state management.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn/UI', 'Zustand', 'Tanstack Table'],
      image: '/dashboard.png',
      github: 'https://github.com/Shresthakhya7/tasks-dashboard',
      live: 'https://user-tasks-dashboard.netlify.app/',
    },
    {
      title: 'ToDo List App',
      description: 'A ToDo List App where users can add, manage, and order their tasks according to their necessity.',
      tags: ['React', 'JavaScript', 'HTML', 'CSS'],
      image: '/todo.png',
      github: 'https://github.com/Shresthakhya7/todolist',
      live: 'https://Shresthakhya7.github.io/todolist',
    },
    {
      title: 'Quote Generator',
      description: 'An app to generate quote and have a feature to change themes and font size increment.',
      tags: ['React', 'JavaScript', 'HTML', 'CSS'],
      image: '/quote.png',
      github: 'https://github.com/Shresthakhya7/Quote-Generator',
      live: 'https://qgenerate.netlify.app/',
    },
    {
      title: 'Ecommerce Beverage Website',
      description: 'A simple project of an ecommerce platform where users can place orders and buy items.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      image: '/ecom.png',
      github: 'https://github.com/Shresthakhya7/project',
      live: 'https://Shresthakhya7.github.io/project',
    },
    {
      title: 'Blog Management Application',
      description: 'Blog Management Application is a project developed using Django Rest Framework and intgerated with Frontend application React Js.',
      tags: ['React', 'Python', 'Django', 'Django REST Frameork'],
      image: '/blog.png',
      github: 'https://github.com/Shresthakhya7/API/tree/master',
    },
    {
      title: 'Movie Recommendation System',
      description: 'An academic project developed using collaborative filtering with cosine similarity and Pearson correlation coefficient to recommend movies to users.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Bootstraps', 'Python', 'Django'],
      image: '/recommend.png',
      github: 'https://github.com/Shresthakhya7/movie-recommendation-system',
    },
    {
      title: 'Movie Projects',
      description: 'Movie Projects was developed using Python with the Django framework. This project is a basic implementation of CRUD operations.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django'],
      image: '/movie.png',
      github: 'https://github.com/Shresthakhya7/python-django-project',
    },
  ];

  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section id="projects" className="pt-20 lg:pt-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 md:mb-4">Featured Projects</h2>
          <p className="text-base md:text-lg text-muted-foreground">Showcase of my personal work and creations</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 bg-background"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-primary/30">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Action buttons: top-right so the description panel never covers them */}
              <div className="absolute top-3 right-3 z-20 flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>

              {/* Fixed-height slot: the grid row height never changes */}
              <div className="relative h-60">
                {/* Panel is anchored to the bottom and grows upward over the image */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex min-h-full flex-col p-4 lg:p-6 bg-background/95 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description: 2 lines with a fade, full text on hover (desktop) or tap (mobile) */}
                  <div
                    className={`
              relative overflow-hidden transition-[max-height] duration-500 ease-in-out
              ${expanded === index ? "max-h-60" : "max-h-12"}
              lg:max-h-12 md:group-hover:max-h-60
              after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-5
              after:bg-linear-to-t after:from-background after:to-transparent
              after:transition-opacity after:duration-300
              ${expanded === index ? "after:opacity-0" : ""}
              lg:group-hover:after:opacity-0
            `}
                  >
                    <p className="text-muted-foreground">{project.description}</p>
                  </div>

                  {/* Touch devices have no hover, so show a toggle there */}
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === index ? null : index)}
                    className="lg:hidden self-start mt-1 text-xs text-cyan-400 hover:text-cyan-300"
                  >
                    {expanded === index ? "Show less" : "Read more"}
                  </button>

                  <div className="lg:mt-auto pt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
