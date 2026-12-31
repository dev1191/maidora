import { BookOpen, Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { PAY_MODEL_GUIDES } from "./compensation-types";

const CARD_STYLES: Record<string, string> = {
    hourly: "border-blue-200/70 bg-blue-50/60 dark:border-blue-900/60 dark:bg-blue-950/20",
    per_shift:
        "border-amber-200/70 bg-amber-50/60 dark:border-amber-900/60 dark:bg-amber-950/20",
    per_booking:
        "border-violet-200/70 bg-violet-50/60 dark:border-violet-900/60 dark:bg-violet-950/20",
    hybrid: "border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/20",
};

export function PayModelGuide() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                    <BookOpen className="size-4 text-muted-foreground" />
                    How Worker Earnings Are Calculated
                </CardTitle>
                <CardDescription>
                    Every worker follows one active compensation plan. Use{" "}
                    <strong>hybrid</strong> (shift base pay + per-booking
                    bonus).
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                    {PAY_MODEL_GUIDES.map((guide) => (
                        <div
                            key={guide.key}
                            className={`flex flex-col gap-2 rounded-lg border p-3.5 ${CARD_STYLES[guide.key] ?? "border-border bg-card"}`}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span className="font-semibold text-foreground">
                                    {guide.title}
                                </span>
                                <Badge
                                    variant={
                                        guide.key === "hybrid"
                                            ? "default"
                                            : "secondary"
                                    }
                                    className="text-[10px]"
                                >
                                    {guide.badge}
                                </Badge>
                            </div>
                            <div className="space-y-1.5 text-xs">
                                <p className="text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                        When:
                                    </span>{" "}
                                    {guide.when}
                                </p>
                                <p className="rounded border border-border bg-card px-2 py-1 font-mono text-[11px] text-foreground">
                                    {guide.formula}
                                </p>
                                <p className="text-muted-foreground">
                                    <span className="font-medium text-foreground">
                                        Example:
                                    </span>{" "}
                                    {guide.example}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <Alert className="border-sky-200/70 bg-sky-50/60 dark:border-sky-900/60 dark:bg-sky-950/20">
                    <Info className="size-4" />
                    <AlertTitle>Important Notes</AlertTitle>
                    <AlertDescription className="block">
                        Amounts are stored in <strong>minor units</strong>{" "}
                        (paise/paisa): <code>1000 = 10.00</code>,{" "}
                        <code>6000 = 60.00</code>. Percentages use{" "}
                        <strong>basis points (bps)</strong>:{" "}
                        <code>1000 bps = 10%</code>, <code>500 bps = 5%</code>.
                        Each earning entry is created once (idempotent) with
                        status <code>available</code> and rolls up into{" "}
                        <strong>Admin → Earnings</strong>.
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
}
