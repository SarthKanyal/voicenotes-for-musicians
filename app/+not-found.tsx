import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundComponent() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ fontSize: 18 }}>
        Are you sure you&apos;re at the right place?
      </Text>
      <Link
        dismissTo
        href="/"
        style={{ fontSize: 20, textDecorationLine: "underline" }}
      >
        Back to Home
      </Link>
    </View>
  );
}
