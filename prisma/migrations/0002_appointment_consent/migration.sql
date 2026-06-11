-- Record the contact-consent checkbox on appointment requests (it was
-- previously validated client/server-side but never persisted).
ALTER TABLE "AppointmentRequest" ADD COLUMN "consent" BOOLEAN NOT NULL DEFAULT false;
