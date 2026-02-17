import React from 'react';
import { useOnboarding } from '@/lib/onboarding-context';
import { Layout } from '@/components/layout';
import { ProgressTracker } from '@/components/progress-tracker';
import { ChatInterface } from '@/components/chat-interface';
import { DocumentUpload } from '@/components/document-upload';
import { PaymentForm } from '@/components/payment-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Check, User, ArrowRight, ArrowLeft } from 'lucide-react';
import { Confetti } from '@/components/ui/confetti';

export default function OnboardingPage() {
  const { currentStage, nextStage, prevStage, updateData, data } = useOnboarding();

  const renderStageContent = () => {
    switch (currentStage) {
      case 'welcome':
        return (
          <div className="space-y-6">
             <div className="text-center space-y-2 mb-8">
               <h1 className="text-4xl font-serif font-bold text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">Welcome to the Future of Enrollment</h1>
               <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
                 Our AI-powered assistant will guide you through every step of your application.
                 Fast, paperless, and intelligent.
               </p>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start animate-in fade-in zoom-in duration-500 delay-200">
                <div className="space-y-6">
                   <FeatureCard 
                     icon="🤖" title="AI Assistant" 
                     desc="Get instant answers and guidance 24/7."
                   />
                   <FeatureCard 
                     icon="📄" title="Smart OCR" 
                     desc="Upload documents and let us extract the data."
                   />
                   <FeatureCard 
                     icon="🔒" title="Secure Payment" 
                     desc="Bank-grade encryption for your tuition deposit."
                   />
                </div>
                <ChatInterface />
             </div>
          </div>
        );

      case 'personal-info':
        return (
          <div className="max-w-xl mx-auto animate-in slide-in-from-right-8 duration-500">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Let's get to know you better.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input 
                      value={data.firstName} 
                      onChange={(e) => updateData({ firstName: e.target.value })}
                      placeholder="Jane" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input 
                      value={data.lastName}
                      onChange={(e) => updateData({ lastName: e.target.value })} 
                      placeholder="Doe" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input placeholder="123 University Ave" />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={prevStage}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
                <Button onClick={nextStage}>Continue <ArrowRight className="w-4 h-4 ml-2"/></Button>
              </CardFooter>
            </Card>
          </div>
        );

      case 'academic-history':
         return (
          <div className="max-w-xl mx-auto animate-in slide-in-from-right-8 duration-500">
            <Card>
              <CardHeader>
                <CardTitle>Academic History</CardTitle>
                <CardDescription>Tell us about your previous education.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>High School / Previous University</Label>
                    <Input placeholder="Springfield High School" />
                </div>
                <div className="space-y-2">
                    <Label>Graduation Year</Label>
                    <Input placeholder="2024" type="number" />
                </div>
                <div className="space-y-2">
                    <Label>GPA</Label>
                    <Input placeholder="3.8" type="number" step="0.1" />
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={prevStage}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
                <Button onClick={nextStage}>Continue <ArrowRight className="w-4 h-4 ml-2"/></Button>
              </CardFooter>
            </Card>
          </div>
        );

      case 'document-upload':
        return (
          <div className="animate-in fade-in duration-500">
             <DocumentUpload />
             <div className="flex justify-start mt-4 max-w-2xl mx-auto">
                <Button variant="ghost" onClick={prevStage}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
             </div>
          </div>
        );

      case 'program-selection':
        return (
          <div className="max-w-3xl mx-auto animate-in slide-in-from-right-8 duration-500">
            <h2 className="text-2xl font-bold mb-6 text-center">Select Your Major</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {['Computer Science', 'Business Administration', 'Mechanical Engineering', 'Digital Arts'].map((program) => (
                 <div 
                    key={program}
                    className={`
                      p-6 rounded-xl border-2 cursor-pointer transition-all hover:scale-105
                      ${data.selectedProgram === program 
                        ? 'border-primary bg-primary/5 shadow-lg' 
                        : 'border-muted hover:border-primary/50'}
                    `}
                    onClick={() => updateData({ selectedProgram: program })}
                 >
                    <h3 className="font-semibold text-lg">{program}</h3>
                    <p className="text-sm text-muted-foreground mt-2">Bachelor of Science • 4 Years</p>
                    {data.selectedProgram === program && (
                      <div className="mt-4 flex justify-end">
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                           <Check className="w-4 h-4 text-white" />
                        </div>
                      </div>
                    )}
                 </div>
               ))}
            </div>
            <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={prevStage}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
                <Button onClick={nextStage} disabled={!data.selectedProgram}>Confirm Selection <ArrowRight className="w-4 h-4 ml-2"/></Button>
            </div>
          </div>
        );

      case 'tuition-payment':
        return (
          <div className="animate-in fade-in duration-500">
             <PaymentForm />
             <div className="flex justify-start mt-4 max-w-lg mx-auto">
                <Button variant="ghost" onClick={prevStage}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
             </div>
          </div>
        );
      
      case 'id-card':
         return (
           <div className="max-w-xl mx-auto text-center animate-in zoom-in duration-500">
              <h2 className="text-2xl font-bold mb-6">Generate Student ID</h2>
              <div className="bg-white text-black rounded-xl shadow-xl overflow-hidden w-full max-w-sm mx-auto border border-gray-200">
                 <div className="h-24 bg-primary relative">
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-20 h-20 rounded-full bg-gray-200 border-4 border-white flex items-center justify-center">
                       <User className="w-10 h-10 text-gray-400" />
                    </div>
                 </div>
                 <div className="pt-10 pb-6 px-4">
                    <h3 className="text-xl font-bold">{data.firstName} {data.lastName || 'Student'}</h3>
                    <p className="text-sm text-gray-500">{data.selectedProgram || 'Unassigned Major'}</p>
                    <div className="mt-6 flex justify-center">
                       <div className="bg-black h-8 w-48 rounded-sm" /> {/* Barcode placeholder */}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">ID: 994821002</p>
                 </div>
              </div>
              <div className="flex justify-between mt-8">
                <Button variant="outline" onClick={prevStage}>Back</Button>
                <Button onClick={nextStage}>Finish Enrollment</Button>
              </div>
           </div>
         );

      case 'complete':
        return (
          <div className="max-w-xl mx-auto text-center animate-in zoom-in duration-500 py-12">
             <Confetti />
             <div className="w-24 h-24 rounded-full bg-green-100 mx-auto flex items-center justify-center mb-6">
                <Check className="w-12 h-12 text-green-600" />
             </div>
             <h1 className="text-4xl font-serif font-bold text-primary mb-4">You're In!</h1>
             <p className="text-lg text-muted-foreground mb-8">
               Congratulations, {data.firstName}! Your enrollment is complete. 
               Welcome to the class of 2030.
             </p>
             <Card>
               <CardContent className="p-6 text-left space-y-2">
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Student Name</span>
                   <span className="font-medium">{data.firstName} {data.lastName}</span>
                 </div>
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Program</span>
                   <span className="font-medium">{data.selectedProgram}</span>
                 </div>
                 <div className="flex justify-between py-2 border-b">
                   <span className="text-muted-foreground">Student ID</span>
                   <span className="font-medium">994821002</span>
                 </div>
                 <div className="flex justify-between py-2">
                   <span className="text-muted-foreground">Start Date</span>
                   <span className="font-medium">Sept 1, 2026</span>
                 </div>
               </CardContent>
             </Card>
             <Button className="mt-8" onClick={() => window.location.href = '/'}>Return to Home</Button>
          </div>
        );

      default:
        return <div>Stage not found</div>;
    }
  };

  return (
    <Layout>
      <ProgressTracker />
      <div className="min-h-[500px]">
        {renderStageContent()}
      </div>
    </Layout>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="flex gap-4 p-4 rounded-lg border bg-card hover:shadow-md transition-shadow">
      <div className="text-2xl">{icon}</div>
      <div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </div>
    </div>
  )
}
