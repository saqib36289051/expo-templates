import { Pressable, Text, View } from "react-native";
import {
  StyleSheet,
  UnistylesRuntime,
  useUnistyles,
  withUnistyles,
} from "react-native-unistyles";

const ThemedPressable = withUnistyles(Pressable);

export default function Index() {
  const { rt } = useUnistyles();
  console.log("🚀 ~ Index ~ rt:", rt.colorScheme)
  function onSwitchTheme(theme: "light" | "dark" | "system") {
    const hasAdaptiveThemes = rt.hasAdaptiveThemes;

    console.log(hasAdaptiveThemes, theme);
    switch (theme) {
      case "system":
        if (hasAdaptiveThemes) {
          return;
        }
        UnistylesRuntime.setAdaptiveThemes(true);
        break;
      case "light":
        if (hasAdaptiveThemes) {
          UnistylesRuntime.setAdaptiveThemes(false);
        }
        UnistylesRuntime.setTheme("light");
        break;
      case "dark":
        if (hasAdaptiveThemes) {
          UnistylesRuntime.setAdaptiveThemes(false);
        }
        UnistylesRuntime.setTheme("dark");
        break;
    }
  }

  return (
    <View style={styles.container}>
      <ThemedPressable onPress={() => onSwitchTheme("system")}>
        <Text>System theme</Text>
      </ThemedPressable>
      <Pressable onPress={() => onSwitchTheme("light")}>
        <Text>Light theme</Text>
      </Pressable>
      <Pressable onPress={() => onSwitchTheme("dark")}>
        <Text>Dark theme</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create((theme,rt) => ({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.background,
    gap: theme.spacing.md,
  },
}));
