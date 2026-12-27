
interface Props {
    onPet: () => void;
    onFeed: () => void;
    animationsEnabled:boolean;
    onToggleAnimations:()=>void;
}

export default function Actions({ onPet, onFeed
    ,animationsEnabled,onToggleAnimations
 }: Props) {
    return (
        <div className="flex gap-3 justify-center">
            <button
                onClick={onPet}
                className="px-4 py-2 rounded-md bg-[var(--vscode-button-background)] text-[var(--vscode-button-foreground)] hover:bg-[var(--vscode-button-hoverBackground)]"
            >
                Pet
            </button>

            <button
                onClick={onFeed}
                className="px-4 py-2 rounded-md bg-[var(--vscode-button-background)] text-[var(--vscode-button-foreground)] hover:bg-[var(--vscode-button-hoverBackground)]"
            >
               🥕
            </button>

            <button onClick={onToggleAnimations} className="motion-button" 
            title="Toggle animation" aria-label="Toggle animation">
                {animationsEnabled?"Motion on":"motion off"}

            </button>
        </div>
    );
}
