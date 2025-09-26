import { Lightbulb, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { GenerateInvestmentTipsOutput } from "@/ai/flows/generate-investment-tips";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface AITipsProps {
  response: GenerateInvestmentTipsOutput | null;
  isLoading: boolean;
}

export function AITips({ response, isLoading }: AITipsProps) {
  if (isLoading) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-6 w-48" />
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/6" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!response) {
    return null;
  }

  return (
    <Card className="animate-in fade-in-50 duration-500 shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-2xl">
          <Lightbulb className="h-6 w-6 text-accent-foreground" />
          Investment Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!response.isRelevant && (
          <Alert className="border-accent bg-accent/50">
            <AlertTriangle className="h-4 w-4 text-accent-foreground" />
            <AlertTitle className="font-semibold text-accent-foreground">
              Note
            </AlertTitle>
            <AlertDescription className="text-accent-foreground/80">
              These are general tips. For advice tailored to your specific
              situation, consider consulting a financial advisor.
            </AlertDescription>
          </Alert>
        )}
        <ul className="space-y-3 list-none p-0">
          {response.tips.map((tip, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
              <p className="text-muted-foreground">{tip}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
