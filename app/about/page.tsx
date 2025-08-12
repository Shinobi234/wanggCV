'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code, Database, Smartphone, TestTube, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/language-context';

export default function About() {
  const { t } = useLanguage();

  const skills = [
    { name: 'Python', icon: Code, level: 90, color: 'text-blue-600' },
    { name: 'Java', icon: Code, level: 85, color: 'text-red-600' },
    { name: 'JavaScript', icon: Globe, level: 88, color: 'text-yellow-500' },
    { name: 'Node.js', icon: Database, level: 80, color: 'text-green-600' },
    { name: 'Android', icon: Smartphone, level: 75, color: 'text-green-500' },
    { name: 'Testing', icon: TestTube, level: 82, color: 'text-purple-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-12"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-primary">
              {t('about.title')}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('about.intro')}
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Photo & Basic Info */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <Card className="overflow-hidden">
                <CardContent className="p-6 space-y-6">
                  <div className="flex justify-center">
                    <Avatar className="w-48 h-48 border-4 border-primary/20">
                      <AvatarFallback className="text-4xl font-bold">
                        NQ
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="text-center space-y-4">
                    <h3 className="text-xl font-semibold">Tran Duy Nhat Quang</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <GraduationCap className="h-4 w-4" />
                        <span>DaLat University</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Lam Dong, Vietnam
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Column - Bio & Details */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
              {/* Bio */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {t('about.bio')}
                  </p>
                </CardContent>
              </Card>

              {/* Education */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <GraduationCap className="h-5 w-5" />
                    {t('about.education')}
                  </h3>
                  <div className="text-muted-foreground whitespace-pre-line">
                    {t('about.educationDetails')}
                  </div>
                </CardContent>
              </Card>

              {/* Interests */}
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold">
                    {t('about.interests')}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(t('about.interestsList') as string[]).map((interest: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Skills Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="text-3xl font-bold text-center">
              {t('about.skills')}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="group"
                >
                  <Card className="transition-all duration-300 group-hover:shadow-lg">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <skill.icon className={`h-8 w-8 ${skill.color}`} />
                        <h3 className="text-lg font-semibold">{skill.name}</h3>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Proficiency</span>
                          <span className="text-sm font-medium">{skill.level}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <motion.div
                            className="bg-primary h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.level}%` }}
                            transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}