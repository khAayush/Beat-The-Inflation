"use client";

import { useTransition } from "react";
import { Archive, Loader2, Send } from "lucide-react";
import { archiveArticle, submitArticleForReview } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function ArticleActions({
  articleId,
  status,
  canSubmit,
  canArchive,
}: {
  articleId: string;
  status: string;
  canSubmit: boolean;
  canArchive: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();

  const submittable = (status === "DRAFT" || status === "REJECTED") && canSubmit;

  return (
    <div className="flex items-center gap-2">
      {submittable && (
        <Button
          size="sm"
          variant="secondary"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const result = await submitArticleForReview(articleId);
              if (result.ok) toast("Submitted for compliance review");
              else toast(result.error ?? "Failed", "error");
            })
          }
        >
          {pending ? (
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
          ) : (
            <Send aria-hidden="true" className="size-3.5" />
          )}
          Submit for review
        </Button>
      )}
      {canArchive && status !== "ARCHIVED" && (
        <Button
          size="sm"
          variant="ghost"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const result = await archiveArticle(articleId);
              if (result.ok) toast("Article archived");
              else toast(result.error ?? "Failed", "error");
            })
          }
        >
          <Archive aria-hidden="true" className="size-3.5" />
          Archive
        </Button>
      )}
    </div>
  );
}
