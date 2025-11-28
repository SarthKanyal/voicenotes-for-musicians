import React, { useEffect, useMemo, useRef } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import Ionicons from "@expo/vector-icons/Ionicons";
import BottomSheet from "@gorhom/bottom-sheet";
import { dummyFolders } from "./data/folders";
import { useFolderStore } from "./stores/useFolderStore";
import { Folder } from "./types/folder";
import { Recording } from "./types/recording";
import ActionBar from "./views/ActionBar";

type Item = {
  id: string;
  name: string;
  type: "folder" | "recording";
  duration?: string;
  items?: Item[];
};
export default function Index() {
  const mockData: Item[] = [
    { id: "1", name: "Album Ideas", type: "folder" },
    { id: "2", name: "Song Ideas", type: "folder" },
    { id: "3", name: "Late Night Riff", type: "recording", duration: "00:47" },
    { id: "4", name: "Drum Loop 002", type: "recording", duration: "01:12" },
    { id: "5", name: "Drum Loop 002", type: "recording", duration: "01:12" },
    { id: "6", name: "Drum Loop 002", type: "recording", duration: "01:12" },
    { id: "7", name: "Drum Loop 002", type: "recording", duration: "01:12" },
    { id: "8", name: "Drum Loop 002", type: "recording", duration: "01:12" },
  ];

  const [currentPath, setCurrentPath] = React.useState<Item[]>([]);
  const [currentItems, setCurrentItems] = React.useState<Item[]>(dummyFolders);
  const [displayItems, setDisplayItems] = React.useState<
    (Recording | Folder)[]
  >([]);
  const {
    currentFolder,
    loadFromStorage,
    path,
    addFolder,
    navigateTo,
    navigateBack,
    root,
    obliterate,
  } = useFolderStore();

  const folderSheetRef = useRef<BottomSheet>(null);
  const recordingSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["25%", "50%", "90%"], []);

  const folder = useFolderStore((state) => state.currentFolder);

  useEffect(() => {
    console.log("loading folder store from storage");
    loadFromStorage();
  }, []);

  useEffect(() => {
    if (folder) {
      // console.log("current folder changed to", folder.name);

      if (folder.folders || folder.recordings) {
        const items: (Recording | Folder)[] = [
          ...folder.folders,
          ...folder.recordings,
        ];

        // console.log("display items updated", folder.recordings);
        setDisplayItems(items);
      }
    }
  }, [folder]);

  const handlePress = (item: Item) => {
    if (item.type === "folder" && item.items) {
      // console.log(item.items);
      const newPath = [...currentPath, item];
      setCurrentPath(newPath);
      const newItems = [...item.items];
      setCurrentItems(newItems);
    }
  };

  const goBack = () => {
    const newPath = [...currentPath];
    newPath.pop();

    if (newPath.length === 0) {
      // console.log(dummyFolders);
      const newItems = [...dummyFolders];
      setCurrentItems(newItems);
    } else {
      // console.log(newPath[newPath.length - 1].items!);
      const newItems = [...newPath[newPath.length - 1].items!];
      setCurrentItems(newItems);
    }

    setCurrentPath(newPath);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: "#000001" }}>
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.heading}
            onPress={() => navigateBack()}
          >
            <Text style={styles.heading}>
              {currentFolder?.id === root?.id ? (
                "My Projects"
              ) : (
                <Text>
                  <Ionicons name="chevron-back" size={16} />
                  {currentFolder?.name}
                </Text>
              )}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.heading} onPress={() => obliterate()}>
            <Text style={styles.text}> Very experimental do not touch</Text>
          </TouchableOpacity>

          <View style={{ height: "100%", paddingBottom: 200 }}>
            <FlatList
              data={displayItems}
              keyExtractor={(f) => f.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={{
                    marginVertical: 8,
                    flexDirection: "row",
                    gap: 5,
                    alignItems: "center",
                  }}
                  onPress={() =>
                    "duration" in item
                      ? console.log("will playback")
                      : navigateTo(item.id)
                  }
                >
                  {"duration" in item ? (
                    <Ionicons name="musical-note" size={36} color={"white"} />
                  ) : (
                    <Ionicons name="folder" size={36} color={"white"} />
                  )}

                  <Text style={{ fontSize: 18, color: "white" }}>
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>

          <ActionBar currentItems={currentItems} currentPath={currentPath} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 10,
  },
  container: {
    // flex: 1,
    // backgroundColor: "#000001",
    // alignItems: "stretch",
    // justifyContent: "center",
    // paddingHorizontal: 10,
    // paddingVertical: 20,
    flex: 1,
    backgroundColor: "#000001",
    paddingHorizontal: 10,
    paddingTop: 20,
  },
  text: {
    color: "#fff",
  },
  linkText: {
    color: "#fff",
    fontSize: 18,
    textDecorationLine: "underline",
  },
  item: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  itemText: {
    color: "#fff",
    fontSize: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  subText: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 2,
  },
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  bottomSheetContentContainer: {
    flex: 1,
    alignItems: "center",
  },
});
