
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function PrepaidCardsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Prepaid Cards</h1>
        <p className="text-muted-foreground">Your prepaid card details.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Prepaid Card Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Prepaid card information will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
