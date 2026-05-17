# DATEV Tool-Kit

Moderne Fullstack-Webapp (Next.js 15 + Supabase) für Rechnungsverwaltung, E‑Rechnungs-Erstellung, Visualisierung, Import/Export und Validierung.

## Setup
1. Supabase-Projekt anlegen.
2. `.env.local` setzen:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (nur serverseitig)
3. Migrationen ausführen (`supabase db push` oder SQL in `supabase/migrations`).
4. `npm install`
5. `npm run dev`

## Enthaltene Module
- Login (`/login`)
- Dashboard, Kunden, Produkte, Rechnungen
- E‑Rechnungen (Import, Viewer, Export)
- Rechnungskorrekturen
- Nummernkreise
- Textbausteine
- Layouts
- Steuerregeln
- Audit-Log

## E-Rechnungs-Hinweise
- E‑Rechnung bedeutet strukturiertes, maschinenlesbares Format (z. B. XRechnung).
- Einfaches PDF ist **keine** E‑Rechnung.
- Bei ZUGFeRD ist XML führend.
- Interne Validierung ist als `internal_validation` zu verstehen.

## Rechtlicher Hinweis
Interne Validierung ersetzt **keine Rechtsberatung** und keine verbindliche externe Normprüfung.

## Externe Validierung
Adapter-Strukturen sind vorhanden (`lib/e-invoice/validators.ts`), produktiv sollten externe XRechnung-/ZUGFeRD-Validatoren angebunden werden.

## Bekannte Einschränkungen
- ZUGFeRD-PDF/A‑3-Einbettung nur als Architektur vorbereitet, nicht vollständig implementiert.
- UI ist als funktionaler Scaffold umgesetzt; einige Fachdialoge/Wizards sind Grundgerüst.
- Erweiterte RLS-Policies müssen organisationsspezifisch ergänzt werden.
