"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, X } from "lucide-react";
import { decideArticleReview } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";

export function ReviewActions({ articleId }: { articleId: string }) {
  const [comment, setComment] = useState("");
  const [pending, startTransition] = useTransition();
  const { toast } = useToast();

  function decide(decision: "APPROVED" | "REJECTED") {
    if (decision === "REJECTED" && comment.trim().length === 0) {
      toast("Add a comment explaining the rejection", "error");
      return;
    }
    startTransition(async () => {
      const result = await decideArticleReview({ articleId, decision, comment: comment.trim() || undefined });
      if (result.ok) {
        toast(decision === "APPROVED" ? "Article approved and published" : "Article returned to the editor");
      } else {
        toast(result.error ?? "Review failed", "error");
      }
    });
  }

  return (
    <div className="space-y-3">
      <div>
        <label htmlFor={`comment-${articleId}`} className="text-sm font-medium text-ink">
          Reviewer comment
        </label>
        <Textarea
          id={`comment-${articleId}`}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Required for rejections — cite the section and the concern."
          className="mt-1.5 min-h-20"
        />
      </div>
      <div className="flex gap-2">
        <Button size="sm" disabled={pending} onClick={() => decide("APPROVED")}>
          {pending ? (
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
          ) : (
            <Check aria-hidden="true" className="size-3.5" />
          )}
          Approve & publish
        </Button>
        <Button size="sm" variant="danger" disabled={pending} onClick={() => decide("REJECTED")}>
          <X aria-hidden="true" className="size-3.5" />
          Reject with comment
        </Button>
      </div>
    </div>
  );
}
