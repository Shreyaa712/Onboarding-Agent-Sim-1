import { useState } from 'react';
import { useOnboarding } from '@/lib/onboarding-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const { login } = useOnboarding();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (role: 'student' | 'admin') => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      login(email || `${role}@university.edu`, role);
      setLocation(role === 'admin' ? '/admin' : '/onboarding');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-primary">
        <CardHeader className="text-center space-y-4 pb-2">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
            <img src="/university-logo.png" alt="Logo" className="w-10 h-10 object-contain" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-serif text-primary">AdmissioAI</CardTitle>
            <CardDescription className="text-base">
              Smart Student Onboarding Portal
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <Tabs defaultValue="student" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="student">Student Portal</TabsTrigger>
              <TabsTrigger value="admin">Admin Staff</TabsTrigger>
            </TabsList>
            
            <TabsContent value="student" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Student Email</Label>
                <Input 
                  id="email" 
                  placeholder="student@university.edu" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <Button 
                className="w-full h-11 text-base group" 
                onClick={() => handleLogin('student')}
                disabled={isLoading}
              >
                {isLoading ? 'Authenticating...' : 'Sign In to Portal'}
                {!isLoading && <BookOpen className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                Tip: Leave blank to use demo account
              </p>
            </TabsContent>
            
            <TabsContent value="admin" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email">Staff ID / Email</Label>
                <Input 
                  id="admin-email" 
                  placeholder="admin@university.edu" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  className="h-11"
                />
              </div>
              <Button 
                className="w-full h-11 text-base bg-secondary hover:bg-secondary/90 text-secondary-foreground" 
                onClick={() => handleLogin('admin')}
                disabled={isLoading}
              >
                {isLoading ? 'Verifying...' : 'Access Dashboard'}
                {!isLoading && <ShieldCheck className="w-4 h-4 ml-2" />}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-center border-t py-6 bg-muted/10">
          <p className="text-xs text-muted-foreground">
            © 2026 AdmissioAI System. Secure Simulation Environment.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
