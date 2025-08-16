
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function CardsPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Manage Your Cards</h1>
        <p className="text-muted-foreground">View your debit and credit card details.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Credit Cards</CardTitle>
            <CardDescription>View and manage your credit cards.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/cards/credit">Manage Credit Cards</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Debit Cards</CardTitle>
            <CardDescription>View and manage your debit cards.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/cards/debit">Manage Debit Cards</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Forex Cards</CardTitle>
            <CardDescription>View and manage your forex cards.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/cards/forex">Manage Forex Cards</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Prepaid Cards</CardTitle>
            <CardDescription>View and manage your prepaid cards.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/cards/prepaid">Manage Prepaid Cards</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
