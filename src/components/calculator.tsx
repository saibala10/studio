
"use client";

import { useState, useMemo } from "react";
import {
  IndianRupee,
  Percent,
  Calendar,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  generateInvestmentTips,
  type GenerateInvestmentTipsOutput,
} from "@/ai/flows/generate-investment-tips";
import { AITips } from "./ai-tips";
import { Label } from "@/components/ui/label";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function Calculator() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(5);
  const [years, setYears] = useState(5);
  const [aiResponse, setAiResponse] =
    useState<GenerateInvestmentTipsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { totalValue, estimatedReturn } = useMemo(() => {
    const p = principal;
    const r = rate / 100;
    const t = years;
    const total = p * Math.pow(1 + r, t);
    return {
      totalValue: total,
      estimatedReturn: total - p,
    };
  }, [principal, rate, years]);

  const handleGetAITips = async () => {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const response = await generateInvestmentTips({
        investmentAmount: principal,
        timePeriod: years,
      });
      setAiResponse(response);
    } catch (error) {
      console.error("Failed to get AI tips:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Investment Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <Label
                htmlFor="principal-slider"
                className="flex items-center gap-2 text-lg"
              >
                <IndianRupee className="h-5 w-5 text-primary" />
                Investment Amount
              </Label>
              <span className="text-xl font-semibold text-primary">
                {currencyFormatter.format(principal)}
              </span>
            </div>
            <Slider
              id="principal-slider"
              defaultValue={[principal]}
              min={1000}
              max={1000000}
              step={1000}
              onValueChange={(value) => setPrincipal(value[0])}
            />
          </div>
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <Label
                htmlFor="rate-slider"
                className="flex items-center gap-2 text-lg"
              >
                <Percent className="h-5 w-5 text-primary" />
                Interest Rate (p.a.)
              </Label>
              <span className="text-xl font-semibold text-primary">
                {rate.toFixed(2)}%
              </span>
            </div>
            <Slider
              id="rate-slider"
              defaultValue={[rate]}
              min={1}
              max={20}
              step={0.25}
              onValueChange={(value) => setRate(value[0])}
            />
          </div>
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <Label
                htmlFor="years-select"
                className="flex items-center gap-2 text-lg"
              >
                <Calendar className="h-5 w-5 text-primary" />
                Time Period
              </Label>
              <span className="text-xl font-semibold text-primary">
                {years} {years > 1 ? "Years" : "Year"}
              </span>
            </div>
            <Select
              value={String(years)}
              onValueChange={(value) => setYears(Number(value))}
            >
              <SelectTrigger id="years-select" className="w-full">
                <SelectValue placeholder="Select years" />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: 30 }, (_, i) => i + 1).map((year) => (
                  <SelectItem key={year} value={String(year)}>
                    {year} {year > 1 ? "Years" : "Year"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-8">
        <Card className="shadow-lg text-center">
          <CardHeader>
            <CardTitle className="font-headline flex items-center justify-center gap-2 text-2xl">
              <TrendingUp className="h-6 w-6" />
              Maturity Value
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-muted-foreground">Estimated Return</p>
              <p className="text-3xl font-bold text-primary">
                {currencyFormatter.format(estimatedReturn)}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-muted-foreground">Total Value</p>
              <p className="text-4xl font-bold text-foreground">
                {currencyFormatter.format(totalValue)}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button
            onClick={handleGetAITips}
            disabled={isLoading}
            size="lg"
            className="shadow-md"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            {isLoading ? "Generating Tips..." : "Get AI-Powered Tips"}
          </Button>
        </div>

        <AITips response={aiResponse} isLoading={isLoading} />
      </div>
    </div>
  );
}
