import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import RecordButton from "../components/RecordButton";
import { useAudioRecorderHook } from "../hooks/AudioRecorder";
import { useFolderStore } from "../stores/useFolderStore";
import { useRecorderStore } from "../stores/useRecorderStore";
import { Recording } from "../types/recording";

type Item = {
  id: string;
  name: string;
  type: "folder" | "recording";
  duration?: string;
  items?: Item[];
};
export default function ActionBar({
  currentPath,
  currentItems,
}: {
  currentPath: Item[];
  currentItems: Item[];
}) {
  const folderSheetRef = useRef<BottomSheet>(null);
  const recordingSheetRef = useRef<BottomSheet>(null);

  const [folderName, setFolderName] = useState("");

  const [recordingName, setRecordingName] = useState("");
  const [recording, setRecording] = useState<Recording>();

  const [isRecording, setIsRecording] = useState(false);

  const [seconds, setSeconds] = useState<string>("0.00");
  const [time, setTime] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { audioRecorder, recorderState, record, stopRecording } =
    useAudioRecorderHook();
  const start = () => {
    if (intervalRef.current) return;
    const startTime = Date.now();
    intervalRef.current = setInterval(() => {
      console.log(recorderState.isRecording, recorderState.canRecord);
      setTime(Date.now() - startTime);
      const totalSeconds = ((Date.now() - startTime) / 1000).toFixed(2);

      setSeconds(totalSeconds);
    }, 100); // update every 100 ms
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setSeconds("0.00");
    }
  };

  const {
    recordingState,
    startRecordingState,
    stopRecordingState,
    pauseRecordingState,
    saveRecordingUri,
    currentRecording,
    cleanupRecorderState,
    updateRecordingState,
  } = useRecorderStore();

  //   const [numberOfFolders, setNumberOfFolders] = useState(0);

  const [recordingPlaceHolder, setRecordingPlaceHolder] = useState("");

  const snapPoints = useMemo(() => ["25%", "50%", "90%"], []);

  const {
    addFolder,
    saveToStorage,
    addRecordingToCurrentFolder,
    path,
    currentFolder,
    root,
  } = useFolderStore();

  const [placeHolder, setPlaceHolder] = useState("");

  const [recordingUri, setRecordingUri] = useState<string | null>("");

  useEffect(() => {
    console.log(audioRecorder.uri);
    setRecordingUri(audioRecorder.uri || "");
  }, [audioRecorder.uri]);

  useEffect(() => {
    // setFolderName("");
    // setNumberOfFolders(
    //   currentItems.filter((item) => item.type === "folder").length + 1
    // );
    // console.log("current folder changed, updating placeholders and names");
    // console.log(folderName, recordingName);

    const currentZFolder = useFolderStore.getState().currentFolder;

    setRecordingPlaceHolder("Recording" + currentZFolder?.recordings.length);
    // setRecordingName("Recording" + currentZFolder?.recordings.length);

    // setPlaceHolder(
    //   currentPath.length > 0
    //     ? currentPath[currentPath.length - 1].name +
    //         " " +
    //         (
    //           currentItems.filter((item) => item.type === "folder").length + 1
    //         ).toString()
    //     : "Project  " + (currentItems.length + 1).toString()
    // );
    const numChildFolders = currentZFolder?.folders.length
      ? currentZFolder.folders.length
      : 0;
    setPlaceHolder(
      currentZFolder?.name + " " + (numChildFolders + 1).toString()
    );
    // console.log("Folder name " + currentZFolder?.name);
    setFolderName(
      currentZFolder?.name + " " + (numChildFolders + 1).toString()
    );
  }, [currentFolder, folderName, recordingName]);

  useEffect(() => {
    console.log(recordingState);
    if (currentRecording) {
      setRecording(currentRecording);
    }
  }, [currentRecording, recordingState]);

  const handleRecordingButtonPress = useCallback(async () => {
    await record();
    start();
    console.log("audioRecorder:", audioRecorder);

    console.log("audioRecorder.uri (maybe):", (audioRecorder as any).uri);
    console.log("recorderState (hook):", recorderState);
    // setIsRecording(true);

    startRecordingState();

    // if (recordingName === "") {
    //   updateRecordingState(
    //     "Recording " + (currentFolder?.recordings.length || 0 + 1).toString()
    //   );
    // } else {
    //   updateRecordingState(recordingName);
    // }
    // console.log(currentFolder?.recordings);

    // updateRecordingState(
    //   "Recording " + ((currentFolder?.recordings.length || 0) + 1).toString()
    // );

    // const numRecordings =
    //   (currentFolder?.recordings ? currentFolder.recordings.length : 0) + 1;

    // console.log(numRecordings);

    // if (recordingName === "") {
    //   console.log("No recording name found :(");
    //   updateRecordingState("Recording " + numRecordings.toString());
    // } else {
    //   updateRecordingState(recordingName);
    // }

    console.log("started recording");
  }, []);

  const handleRecordingNameChange = useCallback((name: string) => {
    console.log("should record a change in name to ", name);
    setRecordingName(name);
    updateRecordingState(name);
  }, []);

  // const handleStopButtonPress = useCallback(async () => {
  //   stopRecordingState();
  //   await stopRecording();
  //   stop();

  //   // console.log("updating recording name to ", recordingName);
  //   // updateRecordingState(recordingName);
  //   recordingSheetRef.current?.close();

  //   saveRecordingUri(audioRecorder.uri);

  //   setTimeout(async () => {
  //     const updatedRecording = useRecorderStore.getState().currentRecording;

  //     if (updatedRecording) {
  //       addRecordingToCurrentFolder(updatedRecording);
  //       console.log("in handlestopbp", updatedRecording.name);
  //     }
  //     await saveToStorage();
  //     cleanupRecorderState();
  //     // setRecordingName("");
  //   }, 0);
  // }, []);

  const handleStopButtonPress = useCallback(async () => {
    stopRecordingState();

    // 1️⃣ Wait until stopRecording fully resolves and gives us a URI
    await stopRecording(); // make sure your hook returns the final URI
    // inspect everything we can
    // console.log("audioRecorder:", audioRecorder);

    // console.log("audioRecorder.uri (maybe):", (audioRecorder as any).uri);
    console.log("recorderState (hook):", recorderState);
    stop();

    recordingSheetRef.current?.close();

    // 2️⃣ Update the store only once you have the correct URI and name
    const name =
      recordingName ||
      `Recording ${(currentFolder?.recordings.length || 0) + 1}`;

    updateRecordingState(name);
    console.log("recording url", recorderState.url);
    saveRecordingUri(recordingUri);

    // 3️⃣ Read the updated recording *after* the store updates
    // Wait a microtask to ensure Zustand flushes
    await new Promise((r) => setTimeout(r, 10));

    const updatedRecording = useRecorderStore.getState().currentRecording;
    if (updatedRecording) {
      console.log("Saving", updatedRecording);
      addRecordingToCurrentFolder(updatedRecording);
    }

    await saveToStorage();
    cleanupRecorderState();
  }, [recordingName, currentFolder]);

  const handleRecordingPress = useCallback(async () => {
    recordingSheetRef.current?.snapToIndex(2);
  }, []);

  const handleRecordingClose = useCallback(async () => {
    await stopRecording();

    recordingSheetRef.current?.close();
  }, []);

  const handleSnapPress = useCallback((index: number) => {
    setFolderName("");

    // console.log(numFolders);

    folderSheetRef.current?.snapToIndex(index);
  }, []);
  const handleClosePress = useCallback(() => {
    folderSheetRef.current?.close();
  }, []);

  return (
    <>
      {/* MAIN SCREEN AREA */}

      {/* Floating Action Bar */}
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleSnapPress(2)}
        >
          <MaterialCommunityIcons name="folder-plus" size={48} />
        </TouchableOpacity>

        {/* <TouchableOpacity
          style={styles.actionButton}
          onPress={() =>
            // if (recordingName === "") {
            //   console.log("No recording name found :(");
            //   updateRecordingState("Recording " + numRecordings.toString());
            // } else {
            //   updateRecordingState(recordingName);
            // }
            handleRecordingButtonPress()
          }
          disabled={
            recordingState === "recording" || recordingState === "stopped"
          }
        >
          <MaterialIcons
            name="fiber-manual-record"
            size={48}
            color={isRecording ? "white" : "red"}
          />
        </TouchableOpacity> */}

        <RecordButton />

        {recordingState !== "idle" && (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",

              width: 80,
              height: 48,
            }}
          >
            <Text
              style={{
                fontWeight: "300",
                fontSize: 24,
              }}
              // style={styles.actionButton}
              onPress={() => {
                handleRecordingPress();
              }}
            >
              {seconds}
            </Text>
          </View>
        )}

        {recordingState !== "idle" && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={async () => {
              console.log(
                "current recordings",
                currentFolder?.recordings.length
              );
              // if (recordingName === "") {
              //   updateRecordingState(
              //     "Recording " +
              //       ((currentFolder?.recordings.length || 0) + 1).toString()
              //   );
              // } else {
              //   updateRecordingState(recordingName);
              // }
              console.log(recordingName);
              await handleStopButtonPress();
              setRecordingName("");
            }}
          >
            <MaterialIcons name="stop" size={48} color="gray" />
          </TouchableOpacity>
        )}
      </View>

      {/* Bottom Sheet as sibling, not child */}

      {/* BOTTOM SHEET FOR NEW FOLDER */}
      <BottomSheet
        ref={folderSheetRef}
        snapPoints={snapPoints}
        index={-1}
        backgroundStyle={{ backgroundColor: "#131111" }}
        containerStyle={{ zIndex: 2 }}
        enablePanDownToClose
      >
        <BottomSheetView style={styles.bottomSheetContentContainer}>
          <Text style={{ fontSize: 20, fontWeight: "600", color: "#fff" }}>
            New folder in
            <Text style={{ fontWeight: "700", color: "#d8c1b6" }}>
              {currentPath.length > 0
                ? " " + currentPath[currentPath.length - 1].name
                : " My Projects"}
            </Text>
          </Text>

          <TextInput
            style={styles.input}
            placeholder={
              currentFolder?.name +
              " " +
              ((currentFolder?.folders.length || 0) + 1).toString()
            }
            placeholderTextColor="#999"
            value={folderName}
            onChangeText={(text) => {
              setFolderName(text);
            }}
            onPress={() => handleSnapPress(3)}
          />
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#58dc82" }]}
              onPress={async () => {
                console.log("using folder name", folderName);

                if (folderName === "") {
                  addFolder(placeHolder);
                } else {
                  addFolder(folderName);
                }

                await saveToStorage();
                handleClosePress();
                Keyboard.dismiss();
              }}
            >
              <Ionicons name="checkmark-circle-outline" size={48} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#c64e1e" }]}
            >
              <Ionicons
                name="trash"
                size={48}
                onPress={() => {
                  handleClosePress();
                  Keyboard.dismiss();
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity></TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheet>

      {/* BOTTOM SHEET FOR NEW RECORDING */}
      <BottomSheet
        ref={recordingSheetRef}
        snapPoints={snapPoints}
        enableDynamicSizing={false}
        index={-1}
        enablePanDownToClose
        containerStyle={{ zIndex: 2 }}
        backgroundStyle={{ backgroundColor: "#131111" }}
      >
        <BottomSheetView style={styles.recordSheet}>
          <TextInput
            style={styles.recordingTitle}
            placeholder={
              "Recording " +
              ((currentFolder?.recordings.length || 0) + 1).toString()
            }
            placeholderTextColor="#999"
            value={recordingName}
            onChangeText={(text) => {
              handleRecordingNameChange(text);
            }}
            onPress={() => handleRecordingPress()}
          />

          <Text style={styles.timerText}>{seconds}</Text>

          <View style={styles.timeSeekRow}>
            <TouchableOpacity>
              <MaterialIcons
                name="replay-10"
                size={48}
                color={recordingState === "recording" ? "grey" : "white"}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                if (isRecording) {
                  console.log("Closing recording");
                  handleRecordingClose();
                } else {
                  console.log("Playback started");
                }
              }}
            >
              <MaterialCommunityIcons
                name="play"
                size={64}
                color={recordingState === "recording" ? "grey" : "white"}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <MaterialIcons
                name="forward-10"
                size={48}
                color={recordingState === "recording" ? "grey" : "white"}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[
                styles.button,
                {
                  backgroundColor: "#131111",

                  justifyContent: "center",

                  outlineStyle: "solid",
                  outlineColor: "#bc4dec",
                  outlineWidth: 2,
                },
              ]}
              onPress={() => console.log("Dropped marker")}
            >
              <MaterialCommunityIcons
                name="sign-pole"
                size={24}
                color="#bc4dec"
              />
            </TouchableOpacity>

            {recordingState === "stopped" && (
              <TouchableOpacity
                style={[
                  styles.button,
                  {
                    backgroundColor: "#131111",

                    justifyContent: "center",

                    outlineStyle: "solid",
                    outlineColor: "#e32727",
                    outlineWidth: 2,
                  },
                ]}
                onPress={() => {
                  startRecordingState();
                  console.log("Bottom Sheet recording resuming");
                }}
              >
                <Text style={{ flexWrap: "wrap", color: "#fb1a1a" }}>
                  Resume
                </Text>
              </TouchableOpacity>
            )}
            {recordingState === "recording" && (
              <TouchableOpacity
                style={[
                  styles.button,
                  {
                    backgroundColor: "#131111",

                    width: "100%",

                    outlineStyle: "solid",
                    outlineColor: "#e32727",
                    outlineWidth: 2,
                  },
                ]}
                onPress={() => {
                  console.log("Bottom Sheet recording pausing");
                  pauseRecordingState();
                }}
              >
                <Ionicons name="pause" size={24} color="red" />
              </TouchableOpacity>
            )}

            <TouchableOpacity
              onPress={async () => {
                console.log("Bottom sheet stopping recording");
                if (recordingName === "") {
                  updateRecordingState(
                    "Recording " +
                      (currentFolder?.recordings.length || 0 + 1).toString()
                  );
                } else {
                  updateRecordingState(recordingName);
                }

                await handleStopButtonPress();
              }}
              style={[
                styles.button,
                {
                  backgroundColor: "#131111",

                  outlineStyle: "solid",
                  outlineColor: "#278ee3",
                  outlineWidth: 2,
                },
              ]}
            >
              <Text
                style={{
                  // backgroundColor: "#131111",
                  // fontSize: 24,
                  // width: "100%",
                  // paddingHorizontal: 24,
                  fontSize: 18,
                  color: "#278ee3",
                }}
              >
                Done
              </Text>
            </TouchableOpacity>
          </View>

          <View>
            <Text style={styles.subTitle}>Markers</Text>
            <Text style={styles.markerText}>• Verse Start — 00:12</Text>
            <Text style={styles.markerText}>• Cool Riff — 00:27</Text>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </>
  );
}

const styles = StyleSheet.create({
  timeSeekRow: {
    flexDirection: "row",
    gap: 40,
    marginTop: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  buttonRow: { flexDirection: "row", gap: 10, marginTop: 20 },
  container: {
    position: "absolute",
    gap: 20,
    bottom: 10,
    alignSelf: "center",
    flexDirection: "row",
    backgroundColor: "#eeecec",
    paddingHorizontal: 5,
    paddingVertical: 5,
    borderRadius: 40,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 1,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  actionButton: {
    marginHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  recordButton: {},
  text: {
    color: "#000",
    marginLeft: 6,
    fontSize: 14,
  },
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  bottomSheetContentContainer: {
    flex: 1,
    padding: 36,
    alignItems: "center",
    gap: 20,
  },
  input: {
    backgroundColor: "#222",
    color: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
  },
  recordSheet: {
    flexDirection: "column",
    padding: 24,
    backgroundColor: "#111",
  },
  timerText: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "700",
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginVertical: 16,
    marginHorizontal: 10,
  },
  subTitle: {
    color: "#aaa",
    fontSize: 16,
    marginTop: 20,
  },
  markerText: {
    color: "#fff",
    fontSize: 15,
    marginTop: 6,
  },
  recordingTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
  },
});
