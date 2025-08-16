
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
}

export default function CreditCardsPage() {
  const cardDetails = {
    number: '4012 **** **** 5678',
    holder: 'User',
    expiry: '12/28',
    availableLimit: 100000,
    totalLimit: 150000,
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Credit Cards</h1>
        <p className="text-muted-foreground">View and manage your credit card details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Platinum Card</CardTitle>
          <CardDescription>Details for your primary credit card.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="mx-auto max-w-md rounded-xl bg-gradient-to-br from-primary via-blue-600 to-blue-800 p-6 text-primary-foreground shadow-lg">
              <div className="flex justify-between">
                <span className="font-semibold">BranchBot Bank</span>
                <CreditCard className="h-8 w-8" />
              </div>
              <div className="mt-8">
                <p className="text-2xl font-mono tracking-widest">{cardDetails.number}</p>
              </div>
              <div className="mt-6 flex justify-between">
                <div>
                  <p className="text-xs">Card Holder</p>
                  <p className="font-medium">{cardDetails.holder}</p>
                </div>
                <div>
                  <p className="text-xs">Expires</p>
                  <p className="font-medium">{cardDetails.expiry}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Available Limit</CardDescription>
                  <CardTitle className="text-2xl">{formatCurrency(cardDetails.availableLimit)}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Total Limit</CardDescription>
                  <CardTitle className="text-2xl text-muted-foreground">{formatCurrency(cardDetails.totalLimit)}</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
