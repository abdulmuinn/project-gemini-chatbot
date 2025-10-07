'use client';

import { motion } from 'framer-motion';
import { BookOpen, Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { useState } from 'react';

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const articles = [
    {
      id: 1,
      title: 'Getting Started with React Hooks',
      excerpt: 'Learn how to use React Hooks to manage state and side effects in functional components.',
      author: 'Sarah Johnson',
      date: 'Oct 1, 2025',
      category: 'React',
      readTime: '5 min read',
    },
    {
      id: 2,
      title: 'Advanced TypeScript Patterns',
      excerpt: 'Explore advanced TypeScript patterns and techniques for building robust applications.',
      author: 'Michael Chen',
      date: 'Sep 28, 2025',
      category: 'TypeScript',
      readTime: '8 min read',
    },
    {
      id: 3,
      title: 'Python for Data Science',
      excerpt: 'A comprehensive guide to using Python for data analysis and machine learning.',
      author: 'Emily Davis',
      date: 'Sep 25, 2025',
      category: 'Python',
      readTime: '10 min read',
    },
    {
      id: 4,
      title: 'Building RESTful APIs with Node.js',
      excerpt: 'Learn best practices for designing and implementing RESTful APIs using Node.js.',
      author: 'David Wilson',
      date: 'Sep 22, 2025',
      category: 'Node.js',
      readTime: '7 min read',
    },
    {
      id: 5,
      title: 'CSS Grid vs Flexbox: When to Use Each',
      excerpt: 'Understanding the differences between CSS Grid and Flexbox and when to use each.',
      author: 'Jennifer Lee',
      date: 'Sep 20, 2025',
      category: 'CSS',
      readTime: '6 min read',
    },
    {
      id: 6,
      title: 'Introduction to Machine Learning',
      excerpt: 'Get started with machine learning concepts and build your first ML model.',
      author: 'Robert Brown',
      date: 'Sep 18, 2025',
      category: 'AI/ML',
      readTime: '12 min read',
    },
  ];

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <BookOpen className="h-10 w-10 text-primary neon-glow-purple" />
          <div>
            <h1 className="text-4xl font-bold gradient-text">Developer Articles</h1>
            <p className="text-muted-foreground">Learn from tutorials and best practices</p>
          </div>
        </div>

        <div className="mb-8">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 glass-effect"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <Card className="h-full glass-effect border-white/10 hover:border-primary/50 transition-all cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-primary px-3 py-1 rounded-full glass-effect border border-primary/30">
                      {article.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{article.readTime}</span>
                  </div>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                  <CardDescription>{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" className="text-primary">
                      Read <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No articles found</h3>
            <p className="text-muted-foreground">Try adjusting your search query</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
