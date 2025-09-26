import { Leaf } from "lucide-react";
import { Calculator } from "@/components/calculator";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-background p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-5xl">
        <header className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex items-center gap-3">
            <Leaf className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-4xl font-bold text-foreground md:text-5xl">
              YieldSage
            </h1>
          </div>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Chart your course to financial growth. Input your investment details
            to instantly see your potential returns and get AI-powered tips to
            maximize your yield.
          </p>
        </header>
        <Calculator />
      </div>
    </main>
  );
}
