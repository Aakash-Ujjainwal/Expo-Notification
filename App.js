import React, { useEffect } from "react";
import { Button, StyleSheet, View, Alert } from "react-native";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export default function App() {
  useEffect(() => {
    const subscribe = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log("Notifs Received");
        console.log(notification);
        const name = notification.request.content.data.user;
        console.log(name);
      },
    );

    const subscribe2 = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log("Response Received");
        console.log(response);
      },
    );

    return () => {
      subscribe.remove();
      subscribe2.remove();
    };
  });
  async function getNotifications() {
    try {
      const permission = await Notifications.requestPermissionsAsync();

      if (permission.status !== "granted") {
        Alert.alert("Permission Required", "Please allow notifications");
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Notification at your Disposal",
          body: "This is my first Notification",
          data: {
            user: "John",
          },
        },

        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 3,
        },
      });

      Alert.alert("Success", "Notification scheduled");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <Button title="Notifs" onPress={getNotifications} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
