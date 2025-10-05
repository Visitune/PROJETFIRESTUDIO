"use client";

import { useState } from 'react';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { DELAY_CLASSES } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CalendarIcon, PlaneTakeoff, PlaneLanding, Loader2 } from 'lucide-react';

const searchSchema = z.object({
  from: z.string().length(3, "3 lettres requises").toUpperCase(),
  to: z.string().length(3, "3 lettres requises").toUpperCase(),
  departureDate: z.string().nonempty("Date requise"),
  delayClass: z.string(),
});

type SearchFormValues = z.infer<typeof searchSchema>;
type SearchResult = {
  from: string;
  to: string;
  price: number;
  promoPrice: number;
  delay: number;
};

export function SearchSection() {
  const [result, setResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, control, formState: { errors } } = useForm<SearchFormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: { from: 'TUN', to: 'ORY', departureDate: 'Hier', delayClass: DELAY_CLASSES[0] },
  });

  const onSubmit: SubmitHandler<SearchFormValues> = (data) => {
    setIsLoading(true);
    setResult(null);
    setTimeout(() => {
      const price = Math.floor(Math.random() * 500) + 100;
      setResult({
        ...data,
        price,
        promoPrice: price * 0.13,
        delay: Math.floor(Math.random() * 480) + 30,
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section id="recherche" className="container">
      <h2 className="text-3xl font-bold tracking-tighter text-center sm:text-4xl md:text-5xl">Trouvez votre retard idéal</h2>
      <p className="max-w-xl mx-auto mt-4 text-center text-muted-foreground">Notre algorithme de pointe garantit une expérience d'attente inoubliable.</p>

      <Card className="max-w-4xl mx-auto mt-8">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 items-end">
            <div className="grid gap-2">
              <Label htmlFor="from">De</Label>
              <div className="relative">
                 <PlaneTakeoff className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                 <Input id="from" placeholder="TUN" {...register('from')} className="pl-10 uppercase" />
              </div>
              {errors.from && <p className="text-sm text-destructive">{errors.from.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="to">À</Label>
              <div className="relative">
                <PlaneLanding className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="to" placeholder="ORY" {...register('to')} className="pl-10 uppercase"/>
              </div>
              {errors.to && <p className="text-sm text-destructive">{errors.to.message}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="departureDate">Date de départ</Label>
               <div className="relative">
                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input id="departureDate" {...register('departureDate')} className="pl-10"/>
               </div>
            </div>
            <Controller
              name="delayClass"
              control={control}
              render={({ field }) => (
                <div className="grid gap-2">
                    <Label htmlFor="delayClass">Classe de retard</Label>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <SelectTrigger id="delayClass">
                            <SelectValue placeholder="Classe de retard" />
                        </SelectTrigger>
                        <SelectContent>
                            {DELAY_CLASSES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
              )}
            />
            <div className="flex items-center space-x-2 md:col-span-2 lg:col-span-3 pt-4">
              <Checkbox id="flexible" checked disabled />
              <Label htmlFor="flexible" className="text-sm text-muted-foreground">Je suis flexible de ± 72h (obligatoire)</Label>
            </div>
            <Button type="submit" className="w-full lg:w-auto" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Calcul du retard...' : 'Trouver mon retard'}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {result && (
        <Card className="max-w-2xl mx-auto mt-8 animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="flex items-center gap-4">
                            <span>{result.from}</span>
                            <ArrowRight className="h-5 w-5 text-muted-foreground"/>
                            <span>{result.to}</span>
                        </CardTitle>
                        <p className="text-muted-foreground text-sm mt-1">Votre meilleure option de retard</p>
                    </div>
                    <Badge variant="destructive" className="bg-accent text-accent-foreground">Promo LastMintue</Badge>
                </div>
            </CardHeader>
            <CardContent className="grid gap-4">
                <div className="flex justify-between items-baseline p-4 bg-card-foreground/5 rounded-lg">
                    <div>
                        <p className="text-sm text-muted-foreground">Temps de retard estimé</p>
                        <p className="text-3xl font-bold text-destructive">{Math.floor(result.delay / 60)}h {result.delay % 60}min</p>
                    </div>
                    <div className="text-right">
                        <p className="text-lg text-muted-foreground line-through">
                            {result.price.toFixed(2)}€
                        </p>
                        <p className="text-4xl font-extrabold text-accent">
                            {result.promoPrice.toFixed(2)}€
                        </p>
                    </div>
                </div>
                <Button className="w-full" onClick={() => setResult(null)}>Tenter une autre chance</Button>
            </CardContent>
        </Card>
      )}
    </section>
  );
}
