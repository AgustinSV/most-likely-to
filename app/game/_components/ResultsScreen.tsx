import { Button } from "@/components/ui/button";

export default function ResultsScreen({
  player1,
  player2,
  votes,
  onNextQuestion,
}: {
  player1: string;
  player2: string;
  votes: {
    player1: number;
    player2: number;
  };
  onNextQuestion: () => void;
}) {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-3xl font-bold">Results</h1>

      <div className="text-xl">
        {player1}: {votes.player1} votes
      </div>

      <div className="text-xl">
        {player2}: {votes.player2} votes
      </div>

      <Button
        className="mt-6 text-lg px-6 py-3"
        onClick={onNextQuestion}
      >
        Next Question
      </Button>
    </div>
  );
}
