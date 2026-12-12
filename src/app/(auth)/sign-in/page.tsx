import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AuthForm } from "@/components/auth/auth-form";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string }>;
}) {
  if (await getSession()) redirect("/dashboard");
  const { redirect: redirectTo } = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-md px-4">
        <div className="mb-8 text-center">
          <span className="text-4xl">声</span>
          <h1 className="mt-2 text-2xl font-bold">Welcome back</h1>
          <p className="text-muted">Sign in to continue your JLPT study</p>
        </div>
        <AuthForm mode="sign-in" redirectTo={redirectTo} />
      </div>
    </div>
  );
}
