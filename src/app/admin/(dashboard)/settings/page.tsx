import { auth } from "@/lib/auth";
import { prisma, tryDb } from "@/lib/prisma";
import { Alert } from "@/components/ui/alert";
import { SettingEditor } from "@/components/admin/setting-editor";

export const dynamic = "force-dynamic";

/** Settings surfaced in the admin UI; the seed creates these keys. */
const KNOWN_SETTINGS: { key: string; label: string; description: string }[] = [
  {
    key: "site.tagline",
    label: "Site tagline",
    description: "Short brand line shown in the footer.",
  },
  {
    key: "contact.email",
    label: "Contact email",
    description: "Public inbox for inquiries.",
  },
  {
    key: "contact.phone",
    label: "Contact phone",
    description: "Public phone number.",
  },
  {
    key: "compliance.license_line",
    label: "License disclosure line",
    description: "Shown in the global footer. Replace the placeholder before launch.",
  },
  {
    key: "compliance.testimonial_note",
    label: "Testimonial disclosure",
    description: "Displayed beneath testimonial sections.",
  },
];

export default async function SettingsPage() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";

  const settings = await tryDb(() => prisma.siteSetting.findMany(), []);
  const valueByKey = new Map(settings.map((s) => [s.key, s.value]));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Site settings</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Branding and disclosure text manageable without a deploy. Stored in the database;
          hard defaults in <code>src/lib/site.ts</code> apply when a key is missing.
        </p>
      </div>

      {!isAdmin && (
        <Alert variant="info" title="View-only">
          Editing settings is limited to the Admin role.
        </Alert>
      )}

      {settings.length === 0 && (
        <Alert variant="warning" title="No settings in the database">
          Run <code>npx prisma db seed</code> to create the default settings, or save a value
          below once the database is reachable.
        </Alert>
      )}

      <div className="space-y-4">
        {KNOWN_SETTINGS.map((setting) => (
          <SettingEditor
            key={setting.key}
            settingKey={setting.key}
            label={setting.label}
            description={setting.description}
            value={valueByKey.get(setting.key) ?? ""}
            readOnly={!isAdmin}
          />
        ))}
      </div>
    </div>
  );
}
