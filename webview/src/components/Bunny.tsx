
import type { BunnyState } from "../../../src/types";

interface Props {
    state: BunnyState;
}

const animations: Record<BunnyState, string> = {
    idle: "animate-bounce",
    typing: "animate-pulse",
    saved: "animate-bounce",
    error: "animate-pulse",
    sleeping: "opacity-70",
    happy: "animate-bounce"
};

export default function Bunny({ state }: Props) {
    return (
        <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl border border-[var(--vscode-panel-border)] bg-[var(--vscode-editor-inactiveSelectionBackground)]">

            <div className="absolute bottom-5 h-3 w-20 rounded-full bg-black/10" />

            <img
                src="./bunny.svg"
                alt="Bunbun"
                className={`relative z-10 h-36 w-36 object-contain ${animations[state]}`}
            />

            {state === "happy" || state === "saved" ? (
                <>
                    <span className="absolute left-8 top-8 text-xl text-pink-400">✦</span>
                    <span className="absolute right-8 top-12 text-xl text-pink-400">✧</span>
                </>
            ) : null}

            {state === "sleeping" && (
                <span className="absolute right-10 top-6 text-lg">Zzz</span>
            )}
        </div>
    );
}
