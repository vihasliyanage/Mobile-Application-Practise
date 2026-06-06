import { useState } from "react";
import { View, TextInput, Pressable, StyleSheet, Text } from "react-native";
import { Link, useRouter } from "expo-router";

const validCredentials = {
  username: "Vihas",
  password: "1234",
};

export default function Page() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username.trim() || !password) {
      setError("Please enter username and password.");
      return;
    }

    if (
      username === validCredentials.username &&
      password === validCredentials.password
    ) {
      setError("");
      router.push({
        pathname: "home",
        params: {
          name: username,
        },
      });
      return;
    }

    setError("Invalid username or password.");
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Username"
            placeholderTextColor="#8e8e93"
            value={username}
            onChangeText={setUsername}
            style={styles.input}
          />
        </View>
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#8e8e93"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
        </View>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <Pressable style={styles.buttonContainer} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>
        <Link href="home2" asChild>
          <Pressable style={styles.buttonContainer}>
            <Text style={styles.buttonText}>Counter App</Text>
          </Pressable>
          
        </Link>
        <Link href="home3" asChild>
          <Pressable style={styles.buttonContainer}>
            <Text style={styles.buttonText}>List View (Flat List)</Text>
          </Pressable>
          
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  formContainer: {
    width: "80%",
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 30,
    borderColor: "#F7F7F7",
    backgroundColor: "lightgrey",
  },
  inputWrapper: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  input: {
    height: 50,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#000",
  },
  buttonContainer: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    borderRadius: 20,
    marginBottom: 10,
    shadowColor: "#09121b",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 2,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  errorText: {
    color: "#D8000C",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 12,
  },
});
