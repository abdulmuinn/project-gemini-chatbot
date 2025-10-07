'use client';

import { motion } from 'framer-motion';
import { Shield, Users, FileText, CreditCard, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export default function AdminPage() {
  const stats = [
    { title: 'Total Users', value: '1,247', icon: Users, change: '+12%' },
    { title: 'Active Sessions', value: '342', icon: Activity, change: '+8%' },
    { title: 'Total Articles', value: '156', icon: FileText, change: '+5%' },
    { title: 'Revenue', value: '$24,891', icon: CreditCard, change: '+18%' },
  ];

  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'admin', status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive' },
  ];

  const recentArticles = [
    { id: 1, title: 'Getting Started with React', author: 'Sarah Johnson', status: 'published' },
    { id: 2, title: 'Advanced TypeScript', author: 'Michael Chen', status: 'draft' },
    { id: 3, title: 'Python for Data Science', author: 'Emily Davis', status: 'published' },
  ];

  const recentPayments = [
    { id: 1, user: 'John Doe', amount: '$29.99', status: 'completed', date: 'Oct 7, 2025' },
    { id: 2, user: 'Jane Smith', amount: '$99.99', status: 'completed', date: 'Oct 6, 2025' },
    { id: 3, user: 'Bob Johnson', amount: '$49.99', status: 'pending', date: 'Oct 5, 2025' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-10 w-10 text-primary neon-glow-purple" />
          <div>
            <h1 className="text-4xl font-bold gradient-text">Admin Panel</h1>
            <p className="text-muted-foreground">Manage users, content, and payments</p>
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="glass-effect border border-white/10">
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="articles">Articles</TabsTrigger>
              <TabsTrigger value="payments">Payments</TabsTrigger>
            </TabsList>

            <TabsContent value="users">
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>User Management</CardTitle>
                      <CardDescription>Manage user accounts and permissions</CardDescription>
                    </div>
                    <Button className="neon-glow-purple bg-primary hover:bg-primary/90">
                      Add User
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 rounded-lg glass-effect border border-white/5"
                      >
                        <div>
                          <h3 className="font-semibold">{user.name}</h3>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={user.role === 'admin' ? 'default' : 'secondary'}
                            className={user.role === 'admin' ? 'neon-glow-purple' : ''}
                          >
                            {user.role}
                          </Badge>
                          <Badge
                            variant={user.status === 'active' ? 'default' : 'outline'}
                            className={user.status === 'active' ? 'bg-green-500/20 text-green-400 border-green-400/30' : ''}
                          >
                            {user.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="articles">
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Article Management</CardTitle>
                      <CardDescription>Manage published articles and drafts</CardDescription>
                    </div>
                    <Button className="neon-glow-cyan bg-secondary hover:bg-secondary/90">
                      New Article
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentArticles.map((article) => (
                      <div
                        key={article.id}
                        className="flex items-center justify-between p-4 rounded-lg glass-effect border border-white/5"
                      >
                        <div>
                          <h3 className="font-semibold">{article.title}</h3>
                          <p className="text-sm text-muted-foreground">by {article.author}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={article.status === 'published' ? 'default' : 'outline'}
                            className={
                              article.status === 'published'
                                ? 'bg-green-500/20 text-green-400 border-green-400/30'
                                : 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30'
                            }
                          >
                            {article.status}
                          </Badge>
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="payments">
              <Card className="glass-effect border-white/10">
                <CardHeader>
                  <CardTitle>Payment History</CardTitle>
                  <CardDescription>View and manage payment transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentPayments.map((payment) => (
                      <div
                        key={payment.id}
                        className="flex items-center justify-between p-4 rounded-lg glass-effect border border-white/5"
                      >
                        <div>
                          <h3 className="font-semibold">{payment.user}</h3>
                          <p className="text-sm text-muted-foreground">{payment.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{payment.amount}</span>
                          <Badge
                            variant={payment.status === 'completed' ? 'default' : 'outline'}
                            className={
                              payment.status === 'completed'
                                ? 'bg-green-500/20 text-green-400 border-green-400/30'
                                : 'bg-yellow-500/20 text-yellow-400 border-yellow-400/30'
                            }
                          >
                            {payment.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </motion.div>
    </div>
  );
}
