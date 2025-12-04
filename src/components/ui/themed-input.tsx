import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import {
    StyleProp,
    TextInput,
    TextInputProps,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { StyleSheet, UnistylesRuntime, withUnistyles } from "react-native-unistyles";

type ThemedInputProps = TextInputProps & {
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  type?: "default" | "password";
  error?: boolean;
};

const Input = withUnistyles(TextInput, (theme) => ({
 placeholderTextColor: theme.colors.secondary
}))

export default function ThemedInput({
  containerStyle,
  type = "default",
  inputStyle,
  error,
  ...props
}: ThemedInputProps) {
  const theme = UnistylesRuntime.getTheme()
  
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={[styles.container(isFocused, error), containerStyle]}>
      <Input
        style={[styles.input, inputStyle]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        {...props}
        secureTextEntry={type === "password" && !isPasswordVisible}
      />
      {type === "password" && (
        <TouchableOpacity
          style={styles.icon}
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          <Ionicons
            name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
            size={20}
            color={theme.colors.foreground}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: (isFocused: boolean, error?: boolean) => ({
    width: "100%",
    height: 52,
    borderWidth: 1,
    borderRadius: 5,
    backgroundColor: theme.colors.background,
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    borderColor: isFocused
      ? theme.colors.border
      : error
      ? theme.colors.destructive
      : "transparent",
  }),
  input: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.foreground,
  },
  icon: {
    position: "absolute",
    right: 12,
    top: 15,
  },
}));
