
import type { BunnyState } from "../../../src/types";

interface Props {
    state: BunnyState;
    message: string;
    errors: number;
}

const moods: Record<BunnyState, string> = {
    idle: "chillin",
    typing: "busy bunny",
    saved: "yipeee",
    error: "oopsie",
    sleeping: "sleepyy",
    happy: "happyy yay"
};

export default function Status({ state, message, errors }: Props) {
    return (
        <section className="text-center space-y-2">
            <h2 className="text-lg font-bold">
                {moods[state]}
            </h2>

            <p className="text-sm text-[var(--vscode-descriptionForeground)]">
                {message}
            </p>

            {errors > 0 && (
                <p className="text-xs text-[var(--vscode-errorForeground)]">
                    {errors} error(s) found
                </p>
            )}
        </section>
    );
}
