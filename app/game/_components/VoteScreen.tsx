import PlayerButton from "./PlayerButton";

export default function VoteScreen({
  question,
  player1,
  player2,
  onVote,
}: {
  question: string;
  player1: string;
  player2: string;
  onVote: (player: "player1" | "player2") => void;
}) {
  return (
    <div className="text-pink-500 h-screen flex flex-col">
      <div className="flex-1 flex flex-col">
        <div className="text-2xl text-center flex-1 flex justify-center items-end">
          Who is most likely to...
        </div>
        <div className="text-center flex-2 text-xl text-black flex justify-center items-center mx-14">
          {question}
        </div>
      </div>

      <div className="bg-pink-200 flex-1 flex gap-2 p-2">
        <PlayerButton
          label={player1}
          onClick={() => onVote("player1")}
        />
        <PlayerButton
          label={player2}
          onClick={() => onVote("player2")}
        />
      </div>
    </div>
  );
}
