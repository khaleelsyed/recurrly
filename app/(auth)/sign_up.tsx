import { Link } from "expo-router";
import { Text, View } from "react-native";

const sign_up = () => {
  return (
    <View>
      <Text>Sign Up</Text>
      <Link href="/(auth)/sign_in" className="mt-4 rounded p-4">
        Sign In
      </Link>
    </View>
  );
};

export default sign_up;
