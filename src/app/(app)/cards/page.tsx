import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function CardsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Manage Your Cards</h1>
        <p className="text-muted-foreground">View your debit and credit card details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Cards</CardTitle>
          <CardDescription>
            Here are the cards linked to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Card management functionality will be here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
