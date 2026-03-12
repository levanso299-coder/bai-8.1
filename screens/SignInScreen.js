import { useContext } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";
import { AuthContext } from "../context/AuthContext";

export default function SignInScreen() {
  const { signIn } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <Text>Email ID</Text>
      <TextInput
        placeholder="Enter your email"
        style={styles.input}
      />

      <Text>Password</Text>
      <TextInput
        placeholder="Enter your password"
        secureTextEntry
        style={styles.input}
      />

      <Button title="Sign In" onPress={signIn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5
  }
});