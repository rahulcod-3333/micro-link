
import AuthGate from "../../components/AuthGate";
import LiveFeed from "../../components/LiveFeed";

export const metadata = {
  title: "micro-link | Feed",
  description: "Your profile posts and activity stream.",
};

export default function FeedPage() {
  return (
    <AuthGate>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        <LiveFeed />
      </main>
    </AuthGate>
  );
}
