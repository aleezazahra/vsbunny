import type { BunnyState } from "../../../src/types";
import bunnySvg from "../../public/bunny.svg?raw";

interface Props {
    state: BunnyState;
}


const bunnyUrl = `data:image/svg+xml;base64,${btoa(bunnySvg)}`;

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
                src={bunnyUrl}
                alt="Bunbun the bunny"
                className={`w-32 h-32 rfregobject-contain ${animations[state]}`}
            />
        </div>
    );
}
