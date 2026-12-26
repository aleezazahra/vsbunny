interface Props{
    onPet:()=>void;
    onFeed:()=>void;
}

export default function Actions({onPet,onFeed}:Props){
    return(
        <div className="flex gap-2">
            <button onClick={onPet} className="flex-1 rounded-md border border-[var(--vscode-button-border)] bg-[var(--vscode-button-secondaryBackground)] py-3 px-3 text-sm font-semibold hover:bg-[var(--vscode-button-secondaryHoverBackground)]">

                ♡ Pet
            </button>
            <button onClick={onFeed}
            className="flex-1 rounded-md border border-[var(--vscode-button-border)] bg-[var(--vscode-button-secondaryBackground)] px-3 py-2 text-sm font-semibold hover:bg-[var(--vscode-button-secondaryHoverBackground)]">

                Feed
            </button>
        </div>
    );
}