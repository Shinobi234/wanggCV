'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Globe, Database } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/language-context';

export default function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      title: 'E-Commerce Web Application',
      description: 'Full-stack e-commerce platform built with Node.js, Express, and MongoDB. Features user authentication, shopping cart, payment integration.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
      category: 'Web Development',
      icon: Globe,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: true
    },
    {
      title: 'Task Management Android App',
      description: 'Native Android application for task management with offline support, built using Java and Android Studio.',
      image: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Java', 'Android Studio', 'SQLite', 'Material Design'],
      category: 'Mobile Development',
      icon: Smartphone,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: true
    },
    {
      title: 'Python Data Analysis Tool',
      description: 'Data visualization and analysis tool using Python with Tkinter GUI. Supports CSV import, statistical analysis, and chart generation.',
      image: 'https://images.pexels.com/photos/590041/pexels-photo-590041.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Python', 'Tkinter', 'Pandas', 'Matplotlib'],
      category: 'Desktop Application',
      icon: Database,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: false
    },
    {
      title: 'University Course Management System',
      description: 'Web-based system for managing university courses, student enrollments, and grade tracking.',
      image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      category: 'Web Development',
      icon: Globe,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: false
    },
    {
      title: 'Automated Testing Framework',
      description: 'Custom testing framework built in Java for automated UI testing of web applications.',
      image: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Java', 'Selenium', 'TestNG', 'Maven'],
      category: 'Software Testing',
      icon: Database,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: false
    },
    {
      title: 'Weather Forecast Mobile App',
      description: 'Android weather application with location-based forecasts and beautiful UI animations.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=400',
      technologies: ['Java', 'Android SDK', 'Weather API', 'Material UI'],
      category: 'Mobile Development',
      icon: Smartphone,
      demoUrl: '#',
      githubUrl: 'https://github.com/Shinobi234',
      featured: false
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary">
              {t('projects.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('projects.subtitle')}
            </p>
          </motion.div>

          {/* Featured Projects */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-semibold">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.filter(project => project.featured).map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Card className="overflow-hidden transition-all duration-300 group-hover:shadow-xl">
                    <div className="relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/10" />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary/90 text-primary-foreground">
                          {project.category}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <project.icon className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter className="flex gap-3">
                      <Button variant="default" size="sm" className="flex-1 gap-2">
                        <ExternalLink className="h-4 w-4" />
                        {t('projects.viewDemo')}
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-2">
                        <Github className="h-4 w-4" />
                        {t('projects.viewCode')}
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* All Projects Grid */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-semibold">All Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Card className="overflow-hidden transition-all duration-300 group-hover:shadow-lg h-full flex flex-col">
                    <div className="relative overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/20 transition-opacity group-hover:bg-black/10" />
                      <div className="absolute top-3 left-3">
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-2">
                        <project.icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors leading-tight">
                          {project.title}
                        </h3>
                      </div>
                    </CardHeader>

                    <CardContent className="flex-1 space-y-3 pb-3">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="pt-0 flex gap-2">
                      <Button variant="default" size="sm" className="flex-1">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Github className="h-3 w-3" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Coming Soon */}
          <motion.div 
            variants={itemVariants}
            className="text-center py-12"
          >
            <p className="text-lg text-muted-foreground">
              {t('projects.comingSoon')}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}