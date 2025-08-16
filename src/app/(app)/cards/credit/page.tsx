
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CreditCardsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Credit Cards</h1>
        <p className="text-muted-foreground">Your credit card details.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Credit Card Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Credit card information will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
