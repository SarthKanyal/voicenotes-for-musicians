// RecordingMiniPlayer.tsx
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RecordingMiniPlayer({
  onExpand,
  onStop,
  timer,
}: {
  onExpand: () => void;
  onStop: () => void;
  timer: string;
}) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onExpand}
      activeOpacity={0.9}
    >
      <View style={styles.left}>
        <MaterialIcons name="fiber-manual-record" size={22} color="red" />
        <Text style={styles.timer}>{timer}</Text>
      </View>

      <TouchableOpacity onPress={onExpand}>
        <MaterialIcons name="stop" size={24} color="#fff" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 90, // just above your floating action bar or tab navigator
    left: 10,
    right: 10,
    backgroundColor: "#222",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  timer: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
