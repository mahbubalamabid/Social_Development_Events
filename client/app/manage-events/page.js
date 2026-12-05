import PrivateRoute from "../../components/PrivateRoute";

export const metadata = {
  title: "Manage Events",
};

export default function ManageEventsPage() {
  return (
    <PrivateRoute>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-base-content">
          Manage Events
        </h1>
        <p className="mt-3 text-base text-base-content/75">
          This private page will display events created by the logged-in user
          for updating or deleting.
        </p>
      </section>
    </PrivateRoute>
  );
}
