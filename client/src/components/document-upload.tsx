import React, { useState } from 'react';
import { useOnboarding } from '@/lib/onboarding-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function DocumentUpload() {
  const { updateData, nextStage } = useOnboarding();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'verifying' | 'verified' | 'failed'>('idle');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setVerificationStatus('idle');
      setUploadProgress(0);
    }
  };

  const startUpload = () => {
    if (!file) return;

    setIsUploading(true);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          startVerification();
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const startVerification = () => {
    setVerificationStatus('verifying');
    
    // Simulate OCR / Verification API call
    setTimeout(() => {
      setVerificationStatus('verified');
      updateData({ documentsVerified: true });
      toast({
        title: "Document Verified",
        description: "Your transcript has been successfully processed by our OCR engine.",
        variant: "default",
      });
    }, 2000);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-md">
      <CardHeader>
        <CardTitle>Upload Academic Transcript</CardTitle>
        <CardDescription>
          Please upload your official high school or university transcript (PDF or JPG).
          Our system will automatically extract your GPA and credits.
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="border-2 border-dashed border-muted-foreground/25 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:bg-muted/10 transition-colors relative cursor-pointer group">
          <input 
            type="file" 
            className="absolute inset-0 opacity-0 cursor-pointer"
            accept=".pdf,.jpg,.png"
            onChange={handleFileChange}
            disabled={isUploading || verificationStatus === 'verified'}
          />
          
          {file ? (
             <div className="flex flex-col items-center gap-2">
               <FileText className="w-12 h-12 text-primary" />
               <p className="font-medium text-lg">{file.name}</p>
               <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
               {verificationStatus !== 'verified' && (
                 <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setFile(null); }}>
                   <X className="w-4 h-4 mr-2" /> Remove
                 </Button>
               )}
             </div>
          ) : (
            <>
              <div className="p-4 rounded-full bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Click to upload or drag and drop</h3>
              <p className="text-sm text-muted-foreground mt-1">PDF, JPG or PNG (max. 10MB)</p>
            </>
          )}
        </div>

        {/* Upload Progress */}
        {isUploading && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Uploading...</span>
              <span>{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="h-2" />
          </div>
        )}

        {/* Verification Status */}
        {verificationStatus !== 'idle' && (
          <div className={`p-4 rounded-lg border flex items-start gap-3 transition-all duration-500
            ${verificationStatus === 'verifying' ? 'bg-blue-50 border-blue-100 text-blue-800' : ''}
            ${verificationStatus === 'verified' ? 'bg-green-50 border-green-100 text-green-800' : ''}
            ${verificationStatus === 'failed' ? 'bg-red-50 border-red-100 text-red-800' : ''}
          `}>
            {verificationStatus === 'verifying' && <Loader2 className="w-5 h-5 animate-spin mt-0.5" />}
            {verificationStatus === 'verified' && <CheckCircle2 className="w-5 h-5 mt-0.5" />}
            {verificationStatus === 'failed' && <AlertCircle className="w-5 h-5 mt-0.5" />}
            
            <div>
              <h4 className="font-semibold">
                {verificationStatus === 'verifying' && 'Analyzing Document...'}
                {verificationStatus === 'verified' && 'Verification Successful'}
                {verificationStatus === 'failed' && 'Verification Failed'}
              </h4>
              <p className="text-sm opacity-90">
                {verificationStatus === 'verifying' && 'Our AI is scanning your transcript for authenticity and grade data.'}
                {verificationStatus === 'verified' && 'Document confirmed valid. GPA extracted: 3.8/4.0'}
                {verificationStatus === 'failed' && 'Could not read document. Please upload a clearer copy.'}
              </p>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setFile(null)} disabled={!file || verificationStatus === 'verified'}>Clear</Button>
        
        {verificationStatus === 'idle' && file && (
          <Button onClick={startUpload}>Verify Document</Button>
        )}

        {verificationStatus === 'verified' && (
          <Button onClick={nextStage} className="bg-green-600 hover:bg-green-700">Continue to Program Selection</Button>
        )}
      </CardFooter>
    </Card>
  );
}

function Loader2({ className }: { className?: string }) {
  return <UploadCloud className={className} />; // Fallback icon since lucide Loader2 was imported in another file
}
