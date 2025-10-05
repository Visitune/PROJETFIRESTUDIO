"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { INITIAL_FLIGHTS, CITIES } from '@/lib/data';

type Flight = {
  id: string;
  from: string;
  to: string;
  time: string;
  newTime: string;
  status: 'Retard léger' | 'Retard artistique' | 'Retard cosmique';
};

const getStatusBadgeVariant = (status: Flight['status']) => {
  switch (status) {
    case 'Retard léger': return 'outline';
    case 'Retard artistique': return 'secondary';
    case 'Retard cosmique': return 'destructive';
    default: return 'default';
  }
};

function getNewTime(originalTime: string, delayMinutes: number): string {
    const [hours, minutes] = originalTime.split(':').map(Number);
    const originalDate = new Date();
    originalDate.setHours(hours, minutes, 0, 0);
    const newDate = new Date(originalDate.getTime() + delayMinutes * 60000);
    return newDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', 'h');
}

export function TickerSection() {
  const [flights, setFlights] = useState<Flight[]>(INITIAL_FLIGHTS.map(f => ({...f, status: f.status as Flight['status']})));
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlights(prevFlights => {
        if (prevFlights.length === 0) return [];
        const flightToUpdateIndex = Math.floor(Math.random() * prevFlights.length);
        return prevFlights.map((flight, index) => {
          if (index === flightToUpdateIndex) {
            const delay = Math.floor(Math.random() * 240) + 5;
            let status: Flight['status'] = 'Retard léger';
            if (delay > 120) status = 'Retard cosmique';
            else if (delay > 30) status = 'Retard artistique';
            
            setLastUpdated(flight.id);
            setTimeout(() => setLastUpdated(null), 1000);

            return {
              ...flight,
              newTime: getNewTime(flight.time, delay),
              status: status,
            };
          }
          return flight;
        });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const addRandomDelay = () => {
    const fromCity = CITIES[Math.floor(Math.random() * CITIES.length)];
    let toCity = CITIES[Math.floor(Math.random() * CITIES.length)];
    while (fromCity === toCity) {
      toCity = CITIES[Math.floor(Math.random() * CITIES.length)];
    }

    const newFlight: Flight = {
      id: `TZR${Math.floor(Math.random() * 900) + 100}`,
      from: fromCity,
      to: toCity,
      time: `${String(Math.floor(Math.random() * 24)).padStart(2, '0')}:${String(Math.floor(Math.random() * 59)).padStart(2, '0')}`,
      newTime: '',
      status: 'Retard léger',
    };
    const delay = Math.floor(Math.random() * 240) + 5;
    if (delay > 120) newFlight.status = 'Retard cosmique';
    else if (delay > 30) newFlight.status = 'Retard artistique';
    newFlight.newTime = getNewTime(newFlight.time, delay);
    setFlights(prev => [...prev, newFlight].slice(-10)); // Keep max 10 flights
  };

  return (
    <section id="retards" className="bg-card/50">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Retards en direct</h2>
        <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Notre tableau d'affichage, plus imprévisible que la météo.</p>
        
        <div className="mt-8 rounded-lg border overflow-hidden shadow-2xl bg-background">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b-2 border-primary/50">
                <TableHead className="text-primary">Vol</TableHead>
                <TableHead className="text-primary">De</TableHead>
                <TableHead className="text-primary">À</TableHead>
                <TableHead className="text-center text-primary">Prévu</TableHead>
                <TableHead className="text-center text-primary">Nouvelle heure</TableHead>
                <TableHead className="text-right text-primary">Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {flights.map(flight => (
                <TableRow key={flight.id} className={`transition-colors duration-1000 ${lastUpdated === flight.id ? 'bg-primary/10' : ''}`}>
                  <TableCell className="font-mono font-medium">{flight.id}</TableCell>
                  <TableCell className="font-mono">{flight.from}</TableCell>
                  <TableCell className="font-mono">{flight.to}</TableCell>
                  <TableCell className="font-mono text-center text-muted-foreground line-through">{flight.time}</TableCell>
                  <TableCell className="font-mono text-center text-xl font-bold text-destructive">{flight.newTime}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getStatusBadgeVariant(flight.status)}>{flight.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-6 text-center">
            <Button onClick={addRandomDelay}>Ajouter un retard aléatoire</Button>
        </div>
      </div>
    </section>
  );
}
