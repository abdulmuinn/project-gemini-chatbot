'use client';

import { motion } from 'framer-motion';
import { MessageSquare, FileCode, Clock, TrendingUp, Code, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const stats = [
    { title: 'Conversations', value: '24', icon: MessageSquare, change: '+12%' },
    { title: 'Files Analyzed', value: '48', icon: FileCode, change: '+8%' },
    { title: 'Hours Saved', value: '127', icon: Clock, change: '+25%' },
    { title: 'Code Quality', value: '94%', icon: TrendingUp, change: '+5%' },
  ];

  const recentConversations = [
    {
      id: 1,
      title: 'React Hooks Best Practices',
      messages: 15,
      lastUpdated: '2 hours ago',
    },
    {
      id: 2,
      title: 'Python Data Processing',
      messages: 8,
      lastUpdated: '5 hours ago',
    },
    {
      id: 3,
      title: 'API Design Patterns',
      messages: 22,
      lastUpdated: '1 day ago',
    },
  ];

  const recentUploads = [
    {
      id: 1,
      filename: 'auth.service.ts',
      analysis: 'Good security practices, minor optimization suggestions',
      uploadedAt: '3 hours ago',
    },
    {
      id: 2,
      filename: 'database.py',
      analysis: 'Consider adding connection pooling for better performance',
      uploadedAt: '1 day ago',
    },
    {
      id: 3,
      filename: 'UserComponent.jsx',
      analysis: 'Well-structured component, follows React best practices',
      uploadedAt: '2 days ago',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Zap className="h-10 w-10 text-primary neon-glow-purple" />
          <div>
            <h1 className="text-4xl font-bold gradient-text">Dashboard</h1>
            <p className="text-muted-foreground">Track your coding progress and insights</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <Card className="glass-effect border-white/10 hover:border-primary/50 transition-all">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </CardTitle>
                    <Icon className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold">{stat.value}</div>
                    <p className="text-xs text-primary mt-1">{stat.change} from last month</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Recent Conversations
                </CardTitle>
                <CardDescription>Your latest chat sessions with Nova</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className="p-4 rounded-lg glass-effect border border-white/5 hover:border-primary/30 transition-all cursor-pointer"
                  >
                    <h3 className="font-semibold mb-2">{conversation.title}</h3>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{conversation.messages} messages</span>
                      <span>{conversation.lastUpdated}</span>
                    </div>
                  </div>
                ))}
                <Link href="/chat">
                  <Button className="w-full neon-glow-purple bg-primary hover:bg-primary/90">
                    Start New Conversation
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Card className="glass-effect border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCode className="h-5 w-5 text-primary" />
                  Recent Code Analysis
                </CardTitle>
                <CardDescription>Files you&apos;ve analyzed recently</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentUploads.map((upload) => (
                  <div
                    key={upload.id}
                    className="p-4 rounded-lg glass-effect border border-white/5 hover:border-secondary/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="h-4 w-4 text-secondary" />
                      <h3 className="font-semibold">{upload.filename}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{upload.analysis}</p>
                    <span className="text-xs text-muted-foreground">{upload.uploadedAt}</span>
                  </div>
                ))}
                <Link href="/chat">
                  <Button
                    variant="outline"
                    className="w-full neon-glow-cyan border-secondary text-secondary hover:bg-secondary/10"
                  >
                    Upload New File
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
