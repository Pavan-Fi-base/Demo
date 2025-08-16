'use client';

import React from 'react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { branches } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, LocateFixed } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function LocatorPage() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Branch & ATM Locator</h1>
        <p className="text-muted-foreground">Find BranchBot locations near you.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full">
              {apiKey ? (
                <APIProvider apiKey={apiKey}>
                  <Map
                    defaultCenter={{ lat: 28.6324, lng: 77.217 }}
                    defaultZoom={12}
                    gestureHandling={'greedy'}
                    disableDefaultUI={true}
                    mapId="branchbot_map"
                  >
                    {branches.map((branch) => (
                      <Marker key={branch.id} position={{ lat: branch.lat, lng: branch.lng }} />
                    ))}
                  </Map>
                </APIProvider>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-muted">
                  <LocateFixed className="h-16 w-16 text-muted-foreground" />
                  <p className="mt-4 text-center text-muted-foreground">
                    Google Maps requires an API key to be displayed.
                    <br />
                    Please set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in your environment.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Nearby Locations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {branches.map((branch) => (
                  <div key={branch.id} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{branch.name}</h3>
                      <p className="text-sm text-muted-foreground">{branch.address}</p>
                      <Badge className="mt-1" variant={branch.type === 'Branch' ? 'default' : 'secondary'}>
                        {branch.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
