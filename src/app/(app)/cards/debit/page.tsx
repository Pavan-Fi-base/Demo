
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function DebitCardsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Debit Cards</h1>
        <p className="text-muted-foreground">Your debit card details.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Debit Card Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Debit card information will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
