import { use, useEffect,useState } from "react";

import Bunny from "./components/Bunny";
import Status from "./components/Status";
import Actions from "./components/Actions";

import type{
    BunnyState,
    WebviewMessage,
    ExtensionMessage
} from "../../src/types"

declare function acquireVsCodeApi():{
    postMessage(message:WebviewMessage):void;
}

const vscodeApi=acquireVsCodeApi()

export default function App(){
    const [state,setState]=useState<BunnyState>("idle")

    const[message,setMessage]=useState("chillin")
    const[errors,setErrors]=useState(0)
    const[happiness,setHappiness]=useState(70)

    const[animationsEnabled,setAnimationsEnabled]=useState(true)

    useEffect(()=>{
        const handleMessage=(event:MessageEvent<ExtensionMessage>)=>{
            const data=event.data;

            if (data.command=== "update"){
                setState(data.state)
                setMessage(data.message)
                setErrors(data.errors)
                setHappiness(data.happiness)
            }
        }

        window.addEventListener("message",handleMessage)

        vscodeApi.postMessage({command:"ready"})
        return()=>{
            window.removeEventListener("message",handleMessage)
        }
    },[])

    const send=(commmand:"pet"|"feed"
    )=>{
        vscodeApi.postMessage({command})
    }

    return(
        <main className="pet-container">
            <header className="pet-header">
                <div className="brand">
                    <span className="brandicon">♡</span>
                        <div>
                            <h1>bunbun</h1>
                            <p>your coding companion</p>
                        </div>
                    
                </div>

                
            </header>

            <div className="pet-content">
                <Bunny state={state} animationsEnabled={animationsEnabled} />
                <Status state={state} message={message} errors={errors} happiness={happiness} />
                <Actions onFeed={()=>send("feed")}
                onPet={()=>send("pet")}
                animationsEnabled={animationsEnabled}
                onToggleAnimations={()=>setAnimationsEnabled(previous=>!previous)
                } />

                <footer className="pet-footer">
                    <span> made with pure rage (jk)</span>
                </footer>

            </div>
        </main>
    )
}