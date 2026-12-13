import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const hobbies = [
    "🎬 Watching Movies",
    "📚 Reading",
    "🚗 Traveling",
    "😴 Sleeping",
    "🎮 Gaming",
    "🎧 Music",
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.avatarRing}>
          <Image
            source={require("./assets/profile.png")}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.name}>✨ Nicole Buella ✨</Text>
        <View style={styles.courseBadge}>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>
      </View>

      {/* BODY (scrollable) */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {/* About card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>💖 About Me</Text>
          <Text style={styles.paragraph}>
            Hi! I am a third-year IT student who loves discovering new music,
            exploring new places, and keeping life simple. I enjoy learning about
            technology while also finding time for my passion and adventures.
          </Text>
        </View>

        {/* Hobbies card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🌸 Hobbies</Text>
          <View style={styles.chipRow}>
            {hobbies.map((hobby) => (
              <View key={hobby} style={styles.chip}>
                <Text style={styles.chipText}>{hobby}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Online photo card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📸 Online Photo (uri)</Text>
          <Image
            source={{ uri: "https://picsum.photos/400/250" }}
            style={styles.onlineImage}
          />
        </View>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>🎀 © 2026 Nicole Buella 🎀</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ffd6e7",
  },

  /* Header */
  header: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffd6e7",
    paddingTop: 20,
    paddingBottom: 28,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  avatarRing: {
    padding: 5,
    borderRadius: 70,
    backgroundColor: "#ffffff",
    borderWidth: 3,
    borderColor: "#ff9ec7",
    shadowColor: "#ff6fa8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  name: {
    marginTop: 14,
    fontSize: 26,
    fontWeight: "bold",
    color: "#c2185b",
  },
  courseBadge: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: "#fff0f6",
  },
  course: {
    fontSize: 14,
    color: "#d6336c",
    fontWeight: "600",
  },

  /* Body */
  body: {
    flex: 1,
    backgroundColor: "#fff5f9",
  },
  bodyContent: {
    padding: 16,
    paddingTop: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: "#ffe0ee",
    shadowColor: "#ff9ec7",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#c2185b",
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: "#6b4b5a",
  },

  /* Hobby chips */
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  chip: {
    backgroundColor: "#ffe3ef",
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    fontSize: 14,
    color: "#b3365f",
    fontWeight: "600",
  },

  /* Online image */
  onlineImage: {
    width: "100%",
    height: 180,
    borderRadius: 16,
  },

  /* Footer */
  footer: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffd6e7",
    paddingVertical: 14,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  footerText: {
    fontSize: 13,
    color: "#c2185b",
    fontWeight: "600",
  },
});