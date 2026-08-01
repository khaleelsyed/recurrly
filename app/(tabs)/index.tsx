import "@/global.css";
import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 p-5 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 rounded bg-primary text-white p-4"
      >
        Go to Onboarding
      </Link>
      {/* <Link href="/(auth)/sign_in" className="mt-4 rounded p-4">
        Sign In
      </Link>
      */}

      <Link
        href="/subscriptions/spotify"
        className="mt-4 rounded bg-secondary p-4"
      >
        Spotify Subsciption
      </Link>

      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
        className="mt-4 rounded bg-secondary p-4"
      >
        Claude Subsciption
      </Link>
    </SafeAreaView>
  );
}
