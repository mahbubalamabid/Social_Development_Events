import Link from "next/link";

export const metadata = {
  title: "Home",
};

export default function Home() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-base-300 bg-base-200/50 p-8 text-center sm:p-12">
        <h1 className="text-3xl font-bold tracking-tight text-base-content sm:text-4xl">
          Social Development Events Platform
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-base-content/75">
          Create, join, and track local social service events such as winter
          clothes distribution, tree plantation, and neighborhood cleanup drives.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/upcoming-events"
            className="btn border-0 bg-emerald-600 text-white hover:bg-emerald-700"
          >
            Upcoming Events
          </Link>
        </div>
      </div>
    </section>
  );
}
