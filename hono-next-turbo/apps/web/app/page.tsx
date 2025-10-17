"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { useAuthStore } from "@/lib/stores/auth.store";

export default function HomePage() {
  const t = useTranslations("home");
  const { isAuthenticated, user } = useAuthStore();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight">
            {isHydrated && isAuthenticated && user ? `Welcome back, ${user.name}!` : t("welcome")}
          </h1>
          {isHydrated && isAuthenticated && (
            <Badge variant="default" className="h-6">
              Authenticated
            </Badge>
          )}
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Full-stack monorepo template with Next.js 15, oRPC, Prisma, and multi-tenant architecture.
          Production-ready with authentication, CRUD examples, and modern UI components.
        </p>
      </div>

      {/* Quick Actions */}
      {isHydrated && !isAuthenticated && (
        <Card className="border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle>Get Started</CardTitle>
            <CardDescription>
              Create an account or login to explore all features
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Button asChild size="lg">
              <Link href="/auth/register">Create Account</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/auth/login">Login</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Feature Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Authentication Card */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">🔐</span>
              Authentication
            </CardTitle>
            <CardDescription>
              JWT-based auth with Better Auth, session management, and multi-tenant support
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {isHydrated && isAuthenticated ? (
              <>
                <Button asChild className="w-full">
                  <Link href="/profile">View Profile</Link>
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Manage your account and organizations
                </p>
              </>
            ) : (
              <>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/auth/login">Login</Link>
                </Button>
                <Button asChild className="w-full" variant="outline">
                  <Link href="/auth/register">Register</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Posts CRUD Card */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">📝</span>
              Posts CRUD
            </CardTitle>
            <CardDescription>
              Full CRUD example with create, read, update, delete operations and search
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild className="w-full">
              <Link href="/posts">Manage Posts</Link>
            </Button>
            <ul className="text-xs text-muted-foreground space-y-1 mt-2">
              <li>✓ Create, edit, delete posts</li>
              <li>✓ Status management</li>
              <li>✓ Search functionality</li>
              <li>✓ Multi-tenant isolation</li>
            </ul>
          </CardContent>
        </Card>

        {/* API Documentation Card */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              API Documentation
            </CardTitle>
            <CardDescription>
              Interactive Swagger UI for exploring and testing API endpoints
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild className="w-full" variant="secondary">
              <a
                href="http://localhost:3000"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open Swagger UI ↗
              </a>
            </Button>
            <Button asChild className="w-full" variant="outline">
              <a
                href="http://localhost:3000/openapi.json"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenAPI Spec ↗
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Technology Stack */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Technology Stack</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Frontend Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Frontend</CardTitle>
              <CardDescription>Modern React ecosystem</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Next.js 15</Badge>
                  <span className="text-muted-foreground">App Router + Turbopack</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">React 19</Badge>
                  <span className="text-muted-foreground">Latest features</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">shadcn/ui</Badge>
                  <span className="text-muted-foreground">Beautiful components</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Tailwind v4</Badge>
                  <span className="text-muted-foreground">Utility-first CSS</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Zustand</Badge>
                  <span className="text-muted-foreground">State management</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Backend Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Backend</CardTitle>
              <CardDescription>Type-safe API development</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Hono</Badge>
                  <span className="text-muted-foreground">Ultrafast web framework</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">oRPC</Badge>
                  <span className="text-muted-foreground">End-to-end type safety</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Prisma</Badge>
                  <span className="text-muted-foreground">Type-safe ORM</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Better Auth</Badge>
                  <span className="text-muted-foreground">Authentication</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">SQLite</Badge>
                  <span className="text-muted-foreground">Database (swappable)</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* DevEx Stack */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Developer Experience</CardTitle>
              <CardDescription>Best-in-class tooling</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">pnpm</Badge>
                  <span className="text-muted-foreground">Fast package manager</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Turbo</Badge>
                  <span className="text-muted-foreground">Monorepo build system</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">TypeScript</Badge>
                  <span className="text-muted-foreground">Type safety everywhere</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">ESLint</Badge>
                  <span className="text-muted-foreground">Code quality</span>
                </li>
                <li className="flex items-center gap-2">
                  <Badge variant="secondary">Prettier</Badge>
                  <span className="text-muted-foreground">Code formatting</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Architecture Highlights */}
      <Card>
        <CardHeader>
          <CardTitle>Architecture Highlights</CardTitle>
          <CardDescription>
            Production-ready patterns and best practices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h3 className="font-semibold">🏗️ Clean Architecture</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Layered architecture (Repository → Service → Controller)</li>
                <li>• Separation of concerns</li>
                <li>• Dependency injection ready</li>
                <li>• Easy to test and maintain</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">🔒 Security First</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• JWT authentication with session management</li>
                <li>• Protected routes with middleware</li>
                <li>• Multi-tenant data isolation</li>
                <li>• Environment-based configuration</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">🚀 Performance</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Next.js 15 with Turbopack</li>
                <li>• Optimized bundle sizes</li>
                <li>• Server-side rendering</li>
                <li>• Efficient database queries</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">🎨 Modern UI/UX</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Responsive design with Tailwind CSS</li>
                <li>• Dark mode support (next-themes)</li>
                <li>• Accessible components (Radix UI)</li>
                <li>• Smooth animations and transitions</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Getting Started */}
      {isHydrated && !isAuthenticated && (
        <Card className="border-primary">
          <CardHeader>
            <CardTitle>Ready to Get Started?</CardTitle>
            <CardDescription>
              Create an account to explore all features of this template
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-3">
            <Button asChild size="lg">
              <Link href="/auth/register">Create Account</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/auth/login">Login</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
