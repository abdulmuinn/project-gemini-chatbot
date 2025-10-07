'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Zap, Code, FileSearch, BarChart3, Shield, Sparkles } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Chat',
      description: 'Chat with Nova, your intelligent coding assistant powered by Gemini AI',
    },
    {
      icon: Code,
      title: 'Code Analysis',
      description: 'Upload and analyze code files with AI-driven insights and suggestions',
    },
    {
      icon: FileSearch,
      title: 'Smart Debugging',
      description: 'Get instant help debugging your code with contextual solutions',
    },
    {
      icon: BarChart3,
      title: 'Project Dashboard',
      description: 'Track your coding journey with detailed analytics and history',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-8 mb-20"
      >
        <div className="inline-block">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="mb-6"
          >
            <Zap className="h-20 w-20 text-primary mx-auto neon-glow-purple" />
          </motion.div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">CodeMate</span>
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Your AI-Powered Development Companion
        </p>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Experience the future of coding with our advanced AI assistant. Debug faster, learn smarter, and build better applications.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link href="/auth/register">
            <Button size="lg" className="neon-glow-purple bg-primary hover:bg-primary/90 text-lg px-8">
              Get Started Free
            </Button>
          </Link>
          <Link href="/chat">
            <Button size="lg" variant="outline" className="neon-glow-cyan text-lg px-8">
              Try Demo
            </Button>
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
      >
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Card className="p-6 h-full glass-effect border-white/10 hover:border-primary/50 transition-all">
                <Icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-center glass-effect p-12 rounded-xl border border-white/10"
      >
        <Shield className="h-16 w-16 text-primary mx-auto mb-6 neon-glow-purple" />
        <h2 className="text-3xl font-bold mb-4 gradient-text">
          Trusted by Developers Worldwide
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Join thousands of developers who use CodeMate to accelerate their development workflow and improve code quality.
        </p>
        <Link href="/auth/register">
          <Button size="lg" className="neon-glow-cyan bg-secondary hover:bg-secondary/90">
            Start Your Journey
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
