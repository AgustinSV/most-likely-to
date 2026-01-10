"use client";

import { useEffect, useState } from "react";
import questions from "./questions";
import random from "./random";
import VoteScreen from "./_components/VoteScreen";
import WaitingForVotes from "./_components/WaitingForVotes";
import ResultsScreen from "./_components/ResultsScreen";
import ThankYouScreen from "./_components/ThankYouScreen";

type Phase = "voting" | "waiting" | "results" | "finished";

// Change to 2 for real two-player mode
const REQUIRED_PLAYERS = 2;

export default function GamePage() {
  const player1 = "Agustin";
  const player2 = "Amy";

  const [phase, setPhase] = useState<Phase>("voting");

  const [votes, setVotes] = useState({
    player1: 0,
    player2: 0,
  });

  const [voteCount, setVoteCount] = useState(0);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] =
    useState<typeof questions>([]);

  // Shuffle questions once after hydration
  useEffect(() => {
    setShuffledQuestions(random(questions));
  }, []);

  const question = shuffledQuestions[questionIndex]?.text;

  function submitVote(player: "player1" | "player2") {
    setVotes((prev) => ({
      ...prev,
      [player]: prev[player] + 1,
    }));

    setVoteCount((prev) => {
      const updated = prev + 1;
      setPhase(updated === REQUIRED_PLAYERS ? "results" : "waiting");
      return updated;
    });
  }

  function nextQuestion() {
    const nextIndex = questionIndex + 1;

    if (nextIndex >= shuffledQuestions.length) {
      setPhase("finished");
      return;
    }

    setVotes({
      player1: 0,
      player2: 0,
    });

    setVoteCount(0);
    setPhase("voting");
    setQuestionIndex(nextIndex);
  }

  // Prevent rendering before question is ready
  if (!question && phase !== "finished") {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading…
      </div>
    );
  }

  return (
    <>
      {phase === "voting" && (
        <VoteScreen
          question={question}
          player1={player1}
          player2={player2}
          onVote={submitVote}
        />
      )}

      {phase === "waiting" && <WaitingForVotes />}

      {phase === "results" && (
        <ResultsScreen
          player1={player1}
          player2={player2}
          votes={votes}
          onNextQuestion={nextQuestion}
        />
      )}

      {phase === "finished" && <ThankYouScreen />}
    </>
  );
}
