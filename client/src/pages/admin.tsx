import React from 'react';
import { useOnboarding } from '@/lib/onboarding-context';
import { Layout } from '@/components/layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Users, FileText, DollarSign, Activity } from 'lucide-react';

const enrollmentData = [
  { name: 'Jan', students: 400 },
  { name: 'Feb', students: 300 },
  { name: 'Mar', students: 550 },
  { name: 'Apr', students: 450 },
  { name: 'May', students: 600 },
  { name: 'Jun', students: 750 },
];

const programData = [
  { name: 'Computer Science', value: 400 },
  { name: 'Business', value: 300 },
  { name: 'Engineering', value: 300 },
  { name: 'Arts', value: 200 },
];

const COLORS = ['#3b82f6', '#14b8a6', '#f59e0b', '#ef4444'];

export default function AdminDashboard() {
  const { user } = useOnboarding();

  if (user?.role !== 'admin') {
    return (
      <Layout>
        <div className="flex items-center justify-center h-[50vh]">
          <h1 className="text-2xl font-bold text-destructive">Access Denied: Admin Only</h1>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">Real-time enrollment analytics and system status.</p>
          </div>
          <div className="flex gap-2">
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full border border-green-200 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> System Operational
            </span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Applications" value="2,854" change="+12.5%" icon={Users} color="text-blue-500" />
          <StatCard title="Pending Documents" value="142" change="-5.2%" icon={FileText} color="text-orange-500" />
          <StatCard title="Revenue (MTD)" value="$425k" change="+8.1%" icon={DollarSign} color="text-green-500" />
          <StatCard title="Avg. Process Time" value="1.2 Days" change="-10%" icon={Activity} color="text-purple-500" />
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Detailed Analytics</TabsTrigger>
            <TabsTrigger value="logs">System Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Enrollment Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Trends</CardTitle>
                  <CardDescription>Monthly student application volume</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={enrollmentData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: 'transparent' }}
                      />
                      <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Program Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Program Distribution</CardTitle>
                  <CardDescription>Applications by department</CardDescription>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={programData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {programData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 text-xs text-muted-foreground mt-2">
                    {programData.map((entry, index) => (
                      <div key={entry.name} className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                        {entry.name}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="analytics">
            <Card>
               <CardHeader>
                 <CardTitle>Conversion Funnel</CardTitle>
                 <CardDescription>User drop-off analysis by stage</CardDescription>
               </CardHeader>
               <CardContent className="h-[300px]">
                  <div className="flex items-end justify-between h-full px-12 pb-4 gap-2">
                    {['Visitors', 'Sign Up', 'Docs Upload', 'Payment', 'Enrolled'].map((label, i) => {
                      const heights = ['h-full', 'h-[80%]', 'h-[60%]', 'h-[40%]', 'h-[35%]'];
                      return (
                        <div key={label} className="flex flex-col items-center gap-2 flex-1">
                          <div className={`w-full ${heights[i]} bg-primary/20 rounded-t-lg relative group transition-all hover:bg-primary/40`}>
                             <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-sm font-bold">
                               {['100%', '80%', '60%', '40%', '35%'][i]}
                             </div>
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">{label}</span>
                        </div>
                      )
                    })}
                  </div>
               </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, change, icon: Icon, color }: { title: string, value: string, change: string, icon: any, color: string }) {
  const isPositive = change.startsWith('+');
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-2xl font-bold mt-2">{value}</h3>
          </div>
          <div className={`p-2 rounded-lg bg-muted/50 ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-xs">
          <span className={isPositive ? "text-green-600" : "text-red-600"}>
            {change}
          </span>
          <span className="text-muted-foreground ml-2">from last month</span>
        </div>
      </CardContent>
    </Card>
  );
}
