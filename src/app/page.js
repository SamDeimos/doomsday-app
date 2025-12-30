import Image from "next/image";
import Countdown from "@/components/countdown";

export default function Home() {
  const targetDate = new Date(2026, 11, 18);
  return (
    <main className="bg-hero bg-no-repeat bg-cover bg-center countdown-container min-h-screen flex flex-col items-center justify-center px-4">
      <Countdown targetDate={targetDate} />
    </main>
  );
}
