import { Button } from "@/components/ui/button";
import questions from "./questions";
import random from "./random";

export default function Home() {
  const randomizedQuestions = random(questions);
  const question = randomizedQuestions[0].text;
  const player1 = "Agustin";
  const player2 = "Amy";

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
        <Button
          variant="outline"
          className="
            flex-1 h-full text-lg
            active:scale-95
            active:bg-pink-200
            transition
          "
        >
          {player1}
        </Button>
        <Button
          variant="outline"
          className="
            flex-1 h-full text-lg
            active:scale-95
            active:bg-pink-200
            transition
          "
        >
          {player2}
        </Button>
      </div>
    </div>
  );
}
