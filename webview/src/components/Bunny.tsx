
import type { BunnyState } from "../../../src/types";

interface Props {
    state: BunnyState;
}

const animations: Record<BunnyState, string> = {
    idle: "animate-bounce",
    typing: "animate-pulse",
    saved: "animate-bounce",
    error: "",
    sleeping: "",
    happy: "animate-bounce"
};

export default function Bunny({ state }: Props) {
    return (
        <div className="flex justify-center py-5">
            <img
                src="./bunny.svg"
                alt="Bunbun the bunny"
                className={`w-32 h-32 object-contain ${animations[state]}`}
            />
        </div>
    );
}
