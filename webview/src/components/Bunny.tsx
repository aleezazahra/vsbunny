import type { BunnyState } from "../../../src/types";
import bunnySvg from "../../public/bunny.svg?raw";


interface Props{
    state:BunnyState;
    animationsEnabled:boolean;
}

const bunnyUrl=`data:image/svg+xml;base64,${btoa(bunnySvg)}`

export default function Bunny({
    state,
    animationsEnabled
}:Props){
    return(
        <div className={`bunny-stage ${animationsEnabled?"":"motion-disabled"}`}>
            <div className="bunny-glow">

                <img 
                src={bunnyUrl}
                alt="Bunbun bunny"
                className={`bunny-image bunny-${state}`} />

                <div className="bunny-shadow" />

                {state === "happy" && animationsEnabled &&(
                    <span className="bunny-sparkle">✦</span>

                {state == "sleeping" && (
                    <span className="sleep-indicator">z z z </span>
                )}
                )}

            </div>

        </div>
    )
}