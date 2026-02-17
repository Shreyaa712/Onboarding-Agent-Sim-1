import React, { useState } from 'react';
import { useOnboarding } from '@/lib/onboarding-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { CreditCard, Lock, Wallet } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export function PaymentForm() {
  const { updateData, nextStage } = useOnboarding();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment Gateway
    setTimeout(() => {
      setIsProcessing(false);
      updateData({ paymentStatus: 'completed' });
      toast({
        title: "Payment Successful",
        description: "Your tuition deposit has been received. Welcome aboard!",
        variant: "default",
      });
      nextStage(); // Move to ID Card or Complete
    }, 2500);
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-lg border-t-4 border-t-secondary">
      <CardHeader>
        <CardTitle>Tuition Deposit</CardTitle>
        <CardDescription>
          Secure your spot by paying the refundable deposit of $500.00.
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handlePayment} className="space-y-6">
          <RadioGroup defaultValue="card" onValueChange={setPaymentMethod} className="grid grid-cols-2 gap-4">
            <div>
              <RadioGroupItem value="card" id="card" className="peer sr-only" />
              <Label
                htmlFor="card"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <CreditCard className="mb-3 h-6 w-6" />
                Credit Card
              </Label>
            </div>
            <div>
              <RadioGroupItem value="paypal" id="paypal" className="peer sr-only" />
              <Label
                htmlFor="paypal"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <Wallet className="mb-3 h-6 w-6" />
                PayPal
              </Label>
            </div>
          </RadioGroup>

          {paymentMethod === 'card' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
              <div className="space-y-2">
                <Label htmlFor="name">Cardholder Name</Label>
                <Input id="name" placeholder="John Doe" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="number">Card Number</Label>
                <div className="relative">
                  <Input id="number" placeholder="0000 0000 0000 0000" required />
                  <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" placeholder="MM/YY" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" required />
                </div>
              </div>
            </div>
          )}

          <div className="bg-muted/50 p-4 rounded-lg flex justify-between items-center text-sm">
            <span>Total Deposit</span>
            <span className="font-bold text-lg">$500.00</span>
          </div>

          <Button type="submit" className="w-full h-12 text-base" disabled={isProcessing}>
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4 animate-pulse" /> Processing Secure Payment...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4" /> Pay Securely
              </span>
            )}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <Lock className="w-3 h-3" /> 256-bit SSL Encrypted Transaction
        </p>
      </CardFooter>
    </Card>
  );
}
