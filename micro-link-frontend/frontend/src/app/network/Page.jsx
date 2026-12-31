import AuthGate from "../../components/AuthGate";
import NetworkPage from "../../components/NetworkPage";

export const metadata = {
  title: "micro-link | Network",
  description: "Manage connections and discover new people.",
};

export default function NetworkRoute() {
  return (
    <AuthGate>
      <NetworkPage />
    </AuthGate>
  );
}
