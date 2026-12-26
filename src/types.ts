export type BunnyState=
    | "idle"
    | "typing" | "saved" | "error" | "sleeping" | "happy"

 export interface ExtensionMessage{
    command:"update",
    state:BunnyState;
    message:string;
    errors:number;
 }

 export type WebviewMessage= 
    | {command:"ready"} |{ command :"pet"} |{command:"feed"};