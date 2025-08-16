'use client';

import React, { useState, useTransition } from 'react';
import { generateSavingsTips, type SavingsTipsOutput } from '@/ai/flows/personalized-savings-tips';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2, ThumbsUp } from 'lucide-react';
import { transactions } from '@/lib/mock-data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function SavingsTipsPage() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<SavingsTipsOutput | null>(null);

  const handleGenerateTips = () => {
    startTransition(async () => {
      const transactionHistory = transactions
        .map(
          (t) =>
            `${t.date}: ${t.description} - ${t.type === 'debit' ? '-' : '+'}${t.amount} (${t.category})`
        )
        .join('\n');

      const financialGoals = 'My goal is to save for a down payment on a house within the next 3 years. I also want to build an emergency fund that covers 6 months of my expenses.';

      const response = await generateSavingsTips({ transactionHistory, financialGoals });
      setResult(response);
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Personalized Savings Tips</h1>
        <p className="text-muted-foreground">Let AI analyze your spending and find ways to save.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>AI Savings Advisor</CardTitle>
          <CardDescription>Click the button to get personalized savings tips based on your recent transaction history.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleGenerateTips} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Lightbulb className="mr-2 h-4 w-4" />
                Generate My Savings Tips
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {isPending && (
         <Card>
            <CardHeader>
                <CardTitle>Generating Your Tips...</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="h-8 w-3/4 animate-pulse rounded-md bg-muted"></div>
                <div className="h-20 w-full animate-pulse rounded-md bg-muted"></div>
                <div className="h-8 w-1/2 animate-pulse rounded-md bg-muted"></div>
            </CardContent>
         </Card>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personalized Plan</CardTitle>
            <CardDescription>Here are some tips to help you reach your financial goals faster.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Accordion type="single" collapsible className="w-full">
              {result.savingsTips.map((tip, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left font-semibold text-primary">
                    <div className="flex items-start gap-2">
                      <ThumbsUp className="h-5 w-5 shrink-0 mt-1"/>
                      <span>{`Tip #${index + 1}`}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-base">{tip}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            
            <div className="mt-6 rounded-lg border bg-secondary/50 p-4">
                <h3 className="font-semibold mb-2">Reasoning</h3>
                <p className="text-sm text-muted-foreground">{result.reasoning}</p>
            </div>

          </CardContent>
        </Card>
      )}
    </div>
  );
}
