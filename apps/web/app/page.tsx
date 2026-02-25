import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '@repo/ui';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Website Shell</h1>
        <p className="mt-3 text-lg text-[var(--color-text-secondary)]">
          Your new project is ready. Start building.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Next.js 16</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[var(--color-text-secondary)]">
              App Router, React 19, Turbopack, server components by default.
            </p>
            <Badge variant="success" className="mt-3">
              Ready
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Supabase</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Auth, database, RLS policies, and real-time subscriptions.
            </p>
            <Badge variant="outline" className="mt-3">
              Configure .env
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tailwind CSS 4</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-[var(--color-text-secondary)]">
              CSS-first config with custom theme tokens. Light and dark mode.
            </p>
            <Badge variant="success" className="mt-3">
              Ready
            </Badge>
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <Button>Get Started</Button>
        <Button variant="outline">Documentation</Button>
      </div>
    </main>
  );
}
