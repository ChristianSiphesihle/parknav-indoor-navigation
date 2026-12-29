import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  clearSpot,
  getPhotoUri,
  loadSpot,
  ParkingSpot,
  saveSpot,
} from "@/services/parking-service";

export default function HomeScreen() {
  const theme = useTheme();
  const [spot, setSpot] = useState<ParkingSpot | null>(null);
  const [floor, setFloor] = useState("");
  const [bay, setBay] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  useEffect(() => {
    loadSpot()
      .then(setSpot)
      .catch(() => Alert.alert("Error", "Could not load your parking spot."));
  }, []);

  async function handleTakePhoto() {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Camera access needed", "Allow camera access in Settings.");
        return;
      }
      const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
      if (!result.canceled) setPhotoUri(result.assets[0].uri);
    } catch {
      Alert.alert("Error", "Could not open the camera.");
    }
  }

  async function handleSave() {
    if (!floor.trim() || !bay.trim()) {
      Alert.alert("Missing details", "Enter both the floor and bay number.");
      return;
    }
    const valid = /^[A-Za-z0-9 -]{1,10}$/;
    if (!valid.test(floor.trim()) || !valid.test(bay.trim())) {
      Alert.alert("Check details", "Use up to 10 letters, numbers, spaces or hyphens.");
      return;
    }
    try {
      setSpot(await saveSpot(floor.trim(), bay.trim(), photoUri));
    } catch {
      Alert.alert("Error", "Could not save your parking spot.");
    }
  }

  async function handleClear() {
    if (!spot) return;
    try {
      await clearSpot(spot);
      setSpot(null);
      setFloor("");
      setBay("");
      setPhotoUri(null);
    } catch {
      Alert.alert("Error", "Could not clear your parking spot.");
    }
  }

  const inputStyle = [styles.box, { color: theme.text, backgroundColor: theme.backgroundElement }];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets
        >
          <ThemedText type="title" style={styles.center}>
            ParkNav
          </ThemedText>

          {spot ? (
            <>
              <ThemedText type="subtitle" style={styles.center}>
                Floor {spot.floor}, Bay {spot.bay}
              </ThemedText>
              <ThemedText style={styles.center}>
                Saved {new Date(spot.savedAt).toLocaleString()}
              </ThemedText>
              {spot.photoName && (
                <Image source={{ uri: getPhotoUri(spot.photoName) }} style={styles.photo} />
              )}
              <Pressable style={[styles.box, styles.button]} onPress={handleClear}>
                <ThemedText style={styles.buttonText}>I found my car</ThemedText>
              </Pressable>
            </>
          ) : (
            <>
              <TextInput
                style={inputStyle}
                placeholder="Floor (e.g. P2)"
                placeholderTextColor={theme.textSecondary}
                value={floor}
                onChangeText={setFloor}
              />
              <TextInput
                style={inputStyle}
                placeholder="Bay number (e.g. B14)"
                placeholderTextColor={theme.textSecondary}
                value={bay}
                onChangeText={setBay}
              />
              {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
              <Pressable style={[styles.box, styles.button]} onPress={handleTakePhoto}>
                <ThemedText style={styles.buttonText}>
                  {photoUri ? "Retake Photo" : "Add Photo"}
                </ThemedText>
              </Pressable>
              <Pressable style={[styles.box, styles.button]} onPress={handleSave}>
                <ThemedText style={styles.buttonText}>Save My Parking Spot</ThemedText>
              </Pressable>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flexGrow: 1, justifyContent: "center", padding: Spacing.four, gap: Spacing.three },
  center: { textAlign: "center" },
  box: { padding: Spacing.three, borderRadius: Spacing.three },
  button: { backgroundColor: "#1D5FD1", alignItems: "center" },
  buttonText: { color: "#FFFFFF" },
  photo: { width: "100%", height: 220, borderRadius: Spacing.three },
});
