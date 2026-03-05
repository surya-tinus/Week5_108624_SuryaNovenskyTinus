import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },

  card: {
    marginBottom: 16,
    backgroundColor: "white",
    width: "100%",
    maxWidth: 380,
    borderRadius: 12,

    // shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },

    // shadow (Android)
    elevation: 3,
  },

  cardContent: {
    alignItems: "center",
  },

  textContainer: {
    marginLeft: 16,
    flex: 1,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#333",
    marginTop: 8,
  },

  cardDescription: {
    fontSize: 14,
    color: "#555",
    marginTop: 3,
    marginBottom: 8,
  },
  cardAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    color: "black",
  },  
});

export default styles;