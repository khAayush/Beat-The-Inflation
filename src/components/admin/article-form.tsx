"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { articleSchema, type ArticleFormValues } from "@/lib/validators";
import { saveArticle } from "@/lib/actions/admin";
import { slugify } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, Label } from "@/components/ui/field";
import { Alert } from "@/components/ui/alert";
import { useToast } from "@/components/ui/toast";

interface CategoryOption {
  id: string;
  name: string;
}

export function ArticleForm({
  articleId,
  categories,
  defaultValues,
}: {
  articleId: string | null;
  categories: CategoryOption[];
  defaultValues?: Partial<ArticleFormValues>;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      type: "ARTICLE",
      featured: false,
      ...defaultValues,
    },
  });

  const watchedType = watch("type");

  async function onSubmit(values: ArticleFormValues) {
    setServerError(null);
    const result = await saveArticle(articleId, values);
    if (result.ok) {
      toast(articleId ? "Article updated" : "Draft created");
      router.push("/admin/resources");
      router.refresh();
    } else {
      setServerError(result.error ?? "Could not save the article.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <Field label="Title" htmlFor="article-title" required error={errors.title?.message}>
          <Input
            id="article-title"
            aria-invalid={!!errors.title}
            {...register("title", {
              onBlur: (e) => {
                if (!articleId && !getValues("slug")) {
                  setValue("slug", slugify(e.target.value), { shouldValidate: true });
                }
              },
            })}
          />
        </Field>
        <Field
          label="Slug"
          htmlFor="article-slug"
          required
          error={errors.slug?.message}
          hint="URL path: /resources/<slug>"
        >
          <Input id="article-slug" aria-invalid={!!errors.slug} {...register("slug")} />
        </Field>
        <Field label="Category" htmlFor="article-category" required error={errors.categoryId?.message}>
          <Select id="article-category" defaultValue="" aria-invalid={!!errors.categoryId} {...register("categoryId")}>
            <option value="" disabled>
              Choose a category…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Resource type" htmlFor="article-type" required error={errors.type?.message}>
          <Select id="article-type" {...register("type")}>
            <option value="ARTICLE">Article</option>
            <option value="GUIDE">Downloadable guide</option>
            <option value="VIDEO">Video</option>
          </Select>
        </Field>
        {watchedType === "VIDEO" && (
          <Field
            label="Video embed URL"
            htmlFor="article-video"
            error={errors.videoUrl?.message}
            hint="Use a privacy-enhanced embed URL (youtube-nocookie.com)"
          >
            <Input id="article-video" type="url" {...register("videoUrl")} />
          </Field>
        )}
        {watchedType === "GUIDE" && (
          <Field label="Download URL" htmlFor="article-download" error={errors.downloadUrl?.message}>
            <Input id="article-download" type="url" {...register("downloadUrl")} />
          </Field>
        )}
        <Field
          label="Tags"
          htmlFor="article-tags"
          error={errors.tags?.message}
          hint="Comma-separated, e.g. IUL, crediting, basics"
        >
          <Input id="article-tags" {...register("tags")} />
        </Field>
      </div>

      <Field label="Excerpt" htmlFor="article-excerpt" required error={errors.excerpt?.message}>
        <Textarea id="article-excerpt" className="min-h-20" aria-invalid={!!errors.excerpt} {...register("excerpt")} />
      </Field>

      <Field
        label="Content"
        htmlFor="article-content"
        required
        error={errors.content?.message}
        hint="Markdown subset: ## and ### headings, paragraphs, - lists, **bold**"
      >
        <Textarea
          id="article-content"
          className="min-h-80 font-mono text-xs leading-relaxed"
          aria-invalid={!!errors.content}
          {...register("content")}
        />
      </Field>

      <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-2 p-4">
        <Checkbox id="article-featured" {...register("featured")} />
        <Label htmlFor="article-featured" className="cursor-pointer font-normal text-ink-muted">
          Feature on the home page once approved
        </Label>
      </div>

      <Alert variant="info" title="Compliance workflow">
        Saving creates or updates a <strong>draft</strong>. Publication requires submitting for
        review and approval by a compliance reviewer — drafts are never publicly visible.
      </Alert>

      {serverError && (
        <Alert variant="danger" title="Could not save">
          {serverError}
        </Alert>
      )}

      <div className="flex gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 aria-hidden="true" className="size-4 animate-spin" />}
          {articleId ? "Save changes" : "Create draft"}
        </Button>
        <Button type="button" variant="ghost" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
