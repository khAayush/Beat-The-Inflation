import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma, tryDb } from "@/lib/prisma";
import { Alert } from "@/components/ui/alert";
import { ArticleForm } from "@/components/admin/article-form";

export const dynamic = "force-dynamic";

export default async function NewResourcePage() {
  const session = await auth();
  const role = session?.user?.role;
  if (role !== "ADMIN" && role !== "EDITOR") {
    redirect("/admin/resources");
  }

  const categories = await tryDb(
    () => prisma.resourceCategory.findMany({ orderBy: { name: "asc" } }),
    [],
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">New resource</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Drafts are private until approved through the compliance workflow.
        </p>
      </div>
      {categories.length === 0 ? (
        <Alert variant="warning" title="No categories available">
          Categories load from the database. Run the seed script first:{" "}
          <code>npx prisma db seed</code>.
        </Alert>
      ) : (
        <ArticleForm
          articleId={null}
          categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        />
      )}
    </div>
  );
}
