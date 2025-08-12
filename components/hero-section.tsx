'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Mail, Phone, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useLanguage } from '@/contexts/language-context';
import Link from 'next/link';

const HeroSection = () => {
  const { t } = useLanguage();

  const contactButtons = [
    {
      icon: Mail,
      label: 'Email',
      href: 'mailto:2212449@dlu.edu.vn',
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/Shinobi234',
      color: 'text-gray-800 dark:text-gray-200'
    },
    {
      icon: Phone,
      label: 'Phone',
      href: 'tel:+84912650690',
      color: 'text-green-600 dark:text-green-400'
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg text-muted-foreground"
            >
              {t('home.greeting')}
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-400 bg-clip-text text-transparent drop-shadow-md"
              style={{ textShadow: '0 2px 8px #a5b4fc55' }}
            >
              Tran Duy Nhat Quang
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-2xl lg:text-3xl font-semibold text-foreground"
            >
              {t('home.title')}
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              {t('home.tagline')}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  <Mail className="h-4 w-4" />
                  {t('home.contactMe')}
                </Button>
              </Link>
              
              <Link href="/projects">
                <Button variant="outline" size="lg">
                  {t('home.viewProjects')}
                </Button>
              </Link>
              
              <Button variant="ghost" size="lg" className="gap-2">
                <Download className="h-4 w-4" />
                {t('home.downloadCV')}
              </Button>
            </motion.div>

            {/* Contact Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="flex gap-4 pt-4"
            >
              {contactButtons.map((button, index) => (
                <motion.a
                  key={button.label}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-full border-2 border-border hover:border-primary transition-colors ${button.color}`}
                >
                  <button.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Avatar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
              <Avatar className="w-64 h-64 lg:w-80 lg:h-80 border-4 border-primary/20 relative z-10">
                  <AvatarFallback className="text-4xl lg:text-6xl font-bold">
                    NQ
                  </AvatarFallback>
              </Avatar>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;