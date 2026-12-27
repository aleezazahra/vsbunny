
import type { BunnyState } from "../../../src/types";

interface Props {
    state: BunnyState;
    message: string;
    errors: number;
    happiness:number;
}

const moods: Record<BunnyState, string> = {
    idle: "chillin",
    typing: "busy bunny",
    saved: "yipeee",
    error: "oopsie",
    sleeping: "sleepyy",
    happy: "happyy yay"
};

export default function Status({ state, message, errors,happiness}: Props) {
    return (
       <section className="status-section">
        <div className="mood-heading">
            <h2>{moods[state]}</h2>
            <span className="mood-dot"/>


        </div>
        <p className="status-message">
            {message}

        </p>

        {errors>0 &&(
            <p className="error-message">
                {errors} error{errors === 1?"":"s"} found
            </p>
        )}

        <div className="happiness-section">
            <div className="happiness-label">
                <span>
                    happiness
                </span>
                <span>
                        {happiness}%
                </span>

            </div>

            <div className="happiness-track" role="progressbar"
            aria-valuenow={happiness} aria-valuemin={0} aria-valuemax={100} aria-label="BunBun happiness">

            <div className="happiness-fill" style={{width:`${happiness}`}}>

            </div>

            </div>

        </div>
       </section>
    );
}
