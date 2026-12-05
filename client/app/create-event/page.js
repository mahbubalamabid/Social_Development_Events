import PrivateRoute from "../../components/PrivateRoute";

export const metadata = {
  title: "Create Event",
};

export default function CreateEventPage() {
  return (
    <PrivateRoute>
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-base-content">
          Create Event
        </h1>
        <p className="mt-3 text-base text-base-content/75">
          This private page will let logged-in users create a new social
          service event.
        </p>
      </section>
    </PrivateRoute>
  );
}
