import { Link } from "expo-router";
import { Text, View } from "react-native";

const sign_in = () => {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/(auth)/sign_up" className="mt-4 rounded p-4">
        Create Account
      </Link>
    </View>
  );
};

export default sign_in;
