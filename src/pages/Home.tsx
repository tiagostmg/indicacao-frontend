import { Profile } from "../components/Profile";
import { Ranking } from "../components/Ranking";

export function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start gap-10 p-10">
      <Profile />
      <Ranking />
    </div>
  );
}
