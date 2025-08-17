
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard } from 'lucide-react';

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
}


export default function DebitCardsPage() {
    const cardDetails = {
        number: '5012 **** **** 8765',
        holder: 'User',
        expiry: '10/27',
        linkedAccount: 'Savings **** 6789',
        status: 'Active',
      };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Debit Cards</h1>
        <p className="text-muted-foreground">View and manage your debit card details.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Classic Debit Card</CardTitle>
          <CardDescription>Details for your primary debit card.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="mx-auto max-w-sm rounded-xl bg-gradient-to-br from-primary/80 via-blue-500 to-blue-700 p-6 text-primary-foreground shadow-lg">
              <div className="flex justify-between">
                <span className="font-semibold">NGB Bank</span>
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
                  <CardDescription>Linked Account</CardDescription>
                  <CardTitle className="text-xl">{cardDetails.linkedAccount}</CardTitle>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardDescription>Status</CardDescription>
                  <CardTitle className="text-xl text-green-600">{cardDetails.status}</CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
