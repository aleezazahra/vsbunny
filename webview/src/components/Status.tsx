import type { BunnyState } from "../../../src/types";

interface Props{
    state:BunnyState;
    message:string;
    errors:number;
}

const moodds:Record<BunnyState,string>={
    idle:"chillin",
    typing:"busy bunny",
    saved:"yipeee",
    error:"oopsie",
    sleeping:"sleepyy",
    happy:"happyy yay"
}

export default function Status({
    state,
    message,
    errors

    
}:Props){
    return(
        <div className="space-y-4">
            <div className="text-center">
                <h2 className="text-lg font-bold">
                    {moods[state]}
                </h2>

                <p className="mt-1 text-xs text-[var(--vscode-descriptionForeground)]">
                    {message}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-[var(--vscode-panel-border)] p-3">
                    <p className="text-xs text-[var(--vscode-descriptionForeground)]">

                        Mood
                    </p>
                    <p className="mt-1 text-sm font-semibold capitalize">
                        {state}
                    </p>

                </div>

                <div className="rounded-lg border border-[var(-vscode-panel-border)] p-3">
                    <p className="text-cs text-[var(--vscode-descriptionForeground)]">
                        Problems
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                        {errors}
                    </p>

                </div>

            </div>

        </div>
    )
}