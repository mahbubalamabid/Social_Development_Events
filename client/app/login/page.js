import Link from "next/link";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-base-content">
          Login
        </h1>
        <p className="mt-2 text-sm text-base-content/75">
          Email, password, and social login will be added in the Authentication
          step.
        </p>
        <p className="mt-4 text-sm text-base-content/80">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="font-medium text-emerald-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
