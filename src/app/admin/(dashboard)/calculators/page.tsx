import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma, tryDb } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { AssumptionEditor } from "@/components/admin/assumption-editor";

export const dynamic = "force-dynamic";

export default async function CalculatorsAdminPage() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  const configs = await tryDb(
    () => prisma.calculatorConfig.findMany({ orderBy: { name: "asc" } }),
    [],
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Calculator configuration</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Tune the assumptions behind the public <Link href="/tools" className="font-medium text-brass-strong hover:underline">tools</Link>{" "}
          without touching code. Rates are decimals (0.055 = 5.5%).
        </p>
      </div>

      {!isAdmin && (
        <Alert variant="info" title="View-only">
          Assumption changes are limited to the Admin role because they affect every public
          illustration.
        </Alert>
      )}

      {configs.length === 0 ? (
        <EmptyState
          title="No calculator configs found"
          description="Run the seed script to load the default assumptions: npx prisma db seed. Until then the public tools use safe built-in defaults."
        />
      ) : (
        <div className="grid gap-6 xl:grid-cols-2">
          {configs.map((config) => {
            const assumptions = config.assumptions as Record<string, number>;
            return (
              <Card key={config.key}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <CardTitle>{config.name}</CardTitle>
                    <Badge variant={config.active ? "success" : "outline"}>
                      {config.active ? "Active" : "Inactive"}
                    </Badge>
                  </div>
                  <CardDescription>
                    {config.description} · Updated {formatDateTime(config.updatedAt)}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <dl className="divide-y divide-border">
                    {Object.entries(assumptions).map(([field, value]) => (
                      <div key={field} className="flex items-center justify-between gap-4 py-3">
                        <dt className="text-sm font-medium text-ink">{field}</dt>
                        <dd>
                          <AssumptionEditor
                            calculatorKey={config.key}
                            field={field}
                            value={value}
                            readOnly={!isAdmin}
                          />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
