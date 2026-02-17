import React from 'react';
import { useOnboarding, STAGES } from '@/lib/onboarding-context';
import { Check, Circle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

export function ProgressTracker() {
  const { currentStage, progress } = useOnboarding();

  const currentStageIndex = STAGES.indexOf(currentStage);

  return (
    <div className="w-full space-y-4 mb-8">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold text-primary">Application Progress</h2>
        <span className="text-sm font-medium text-muted-foreground">{progress}% Completed</span>
      </div>
      
      <Progress value={progress} className="h-2 bg-muted" />

      <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mt-4">
        {STAGES.map((stage, index) => {
          const isActive = index === currentStageIndex;
          const isCompleted = index < currentStageIndex;

          return (
            <div key={stage} className="flex flex-col items-center gap-2 group relative">
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300",
                  isActive ? "border-primary bg-primary text-primary-foreground shadow-lg scale-110" :
                  isCompleted ? "border-primary/50 bg-primary/10 text-primary" :
                  "border-muted bg-muted/30 text-muted-foreground"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : 
                 isActive ? <Loader2 className="w-4 h-4 animate-spin" /> :
                 <span className="text-xs">{index + 1}</span>}
              </div>
              <span className={cn(
                "hidden md:block text-[10px] text-center font-medium leading-tight transition-colors px-1",
                isActive ? "text-primary font-bold" : 
                isCompleted ? "text-foreground" : 
                "text-muted-foreground"
              )}>
                {stage.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
              </span>
              
              {/* Connector Line (except last) */}
              {index < STAGES.length - 1 && (
                <div className={cn(
                  "hidden md:block absolute top-4 left-1/2 w-full h-0.5 -z-10",
                  index < currentStageIndex ? "bg-primary/50" : "bg-muted"
                )} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
