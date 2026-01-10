import { Button } from "@/components/ui/button";

export default function PlayerButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="
        flex-1 h-full text-lg
        active:scale-95
        active:bg-pink-200
        transition
      "
    >
      {label}
    </Button>
  );
}
