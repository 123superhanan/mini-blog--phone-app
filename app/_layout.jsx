import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PostsProvider } from "./context/PostsContext";
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PostsProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </PostsProvider>
    </SafeAreaProvider>
  );
}
