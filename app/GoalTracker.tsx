import { hasCrate, type Puzzle } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const fulfilled =
    puzzle.layout.goals.filter((goal) => hasCrate(puzzle, goal)).length;
  const total = puzzle.layout.goals.length;

  return (
    <p>
      Goals filled: {fulfilled} of {total}
    </p>
  );
}
