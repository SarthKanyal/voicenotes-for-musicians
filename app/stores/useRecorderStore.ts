import { create } from "zustand";
import { Recording } from "../types/recording";

export type RecordingUri = 
    {recordingUri : string | null}


export interface RecorderState {
    recordingState : "idle" | "recording" | "stopped",
    recordingUri : RecordingUri['recordingUri'],
    currentRecording : Recording | null;
    startRecordingState : () => void;
    stopRecordingState : () => void;
    pauseRecordingState : () => void;
    cleanupRecorderState : () => void;
    updateRecordingState : (name? : string) => void;
    saveRecordingUri : (recordingUri : RecordingUri['recordingUri']) => void;
}

const RECORDING_TEMPLATE =  {
                createdAt: new Date().toISOString(),
                duration : 0,
                id : Date.now().toString(),
                name : "",
                uri : ""
            };

export const useRecorderStore = create<RecorderState>((set)=>({
    // currentRecording :  {
    //     createdAt: new Date().toISOString(),
    //     duration : 0,
    //     id : Date.now().toString(),
    //     name : "",
    //     uri : ""
    // } ,
    currentRecording : null,
    recordingState : "idle",
    recordingUri : null,
    startRecordingState : () => {
        set((state : RecorderState) => {
            
            if(state.currentRecording) return state;
            
            const currentRecording : Recording =  {name : "", uri : "", duration : 0,createdAt: new Date().toISOString(),id:Date.now().toString(),};
            
            console.log("created new recording object")
            return {currentRecording : currentRecording, recordingState : "recording"};
        });

        // set({recordingState : "recording"})
    },
    stopRecordingState : () => {set({recordingState: "idle"})},
    pauseRecordingState : () => {set({recordingState: "stopped"})},
    updateRecordingState : (name? : string) => {
        set((state : RecorderState) => {
            
            if(!state.currentRecording) return state;

            const newCurrentRecording : Recording = structuredClone(state.currentRecording);


            if(name){
                newCurrentRecording.name = name;
            }

            console.log("updating recording with name",name);

            return {currentRecording : newCurrentRecording};
            
        });
        
        
    },
    saveRecordingUri : (recordingUri : RecordingUri['recordingUri']) => {
        set((state : RecorderState) => {
            
            if(!state.currentRecording || !recordingUri) return state;
            
            const newCurrentRecording = structuredClone(state.currentRecording);

            newCurrentRecording.uri = recordingUri;

            console.log("trying to save",recordingUri);

            return {currentRecording : newCurrentRecording, recordingState : "idle"};
        });
        
        // set({recordingState : "recording"})
    },
    cleanupRecorderState : () => set((state : RecorderState) => {
        return {
            currentRecording : null
        }
    })
}));