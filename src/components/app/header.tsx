import { Scissors, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AppHeader() {
  return (
    <header className="p-4 sm:p-6 border-b border-border/60 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 cursor-pointer">
          <Scissors className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            StitchSync
          </h1>
        </a>
        <nav className="flex items-center gap-2">
          <Button variant="ghost">Sign In</Button>
          <Button>Sign Up</Button>
          <Button variant="outline" size="icon" className="ml-2 hidden sm:inline-flex">
            <ShoppingBag className="h-5 w-5" />
            <span className="sr-only">Shopping Bag</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
