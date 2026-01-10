export default function WaitingForVotes() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">
        Waiting for other player…
      </h1>

      <div className="animate-pulse text-xl">
        ⏳
      </div>
    </div>
  );
}
