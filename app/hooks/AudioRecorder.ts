import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { useEffect } from 'react';
import { Alert } from 'react-native';

export function useAudioRecorderHook() {
    const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
    const recorderState = useAudioRecorderState(audioRecorder);

    const record = async () => {
        await audioRecorder.prepareToRecordAsync();
        audioRecorder.record();
    };

    const stopRecording = async () => {
        await audioRecorder.stop();
    };

    useEffect(() => {
        (async () => {
            const {status,granted} = await requestRecordingPermissionsAsync();
            if(!granted){
                Alert.alert("Permission to access microphone is required!",status);
            }else{
                console.log("permission granted")
            }

            setAudioModeAsync({
                playsInSilentMode : true,
                allowsRecording : true,

            });
        })();
    },[]);

    return {
        audioRecorder,
        recorderState,
        record,
        stopRecording
    }

}
