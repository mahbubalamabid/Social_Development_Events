import Link from "next/link";

export const metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold tracking-tight text-base-content">
          Register
        </h1>
        <p className="mt-2 text-sm text-base-content/75">
          Account registration will be added in the Authentication step.
        </p>
        <p className="mt-4 text-sm text-base-content/80">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-emerald-600 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
