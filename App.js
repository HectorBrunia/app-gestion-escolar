import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import Icon from "react-native-ico-material-design";
const iconHeigt = 30;
const iconWidth = 30;

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.navContainer}>
        <View classname style={styles.navBar}>
          <Pressable
            onPress={() => this.changeText("Favourites")}
            style={styles.IconB}
            android_ripple={{ borderless: true, radius: 50 }}
          >
            <Icon
              name="user-account-box"
              height={iconHeigt}
              width={iconWidth}
              color="#448aff"
            />
          </Pressable>

          <Pressable
            onPress={() => this.changeText("Favourites")}
            style={styles.IconB}
            android_ripple={{ borderless: true, radius: 50 }}
          >
            <Icon
              name="list-of-three-elements-on-black-background"
              height={iconHeigt}
              width={iconWidth}
              color="#448aff"
            />
          </Pressable>

          <Pressable
            onPress={() => this.changeText("Favourites")}
            style={styles.IconB}
            android_ripple={{ borderless: true, radius: 50 }}
          >
            <Icon
              name="settings-cogwheel-button"
              height={iconHeigt}
              width={iconWidth}
              color="#448aff"
            />
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    alignItems: "center",
    justifyContent: "top",
  },
  navContainer: {
    position: "absolute",
    alignItems: "center",
    bottom: 20,
  },
  navBar: {
    flexDirection: "row",
    backgroundColor: "#eee",
    width: "90%",
    justifyContent: "space-evenly",
    borderRadius: 40,
  },
  IconB: {
    padding: 14,
  },
});
