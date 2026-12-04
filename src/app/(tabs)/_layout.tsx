import AnimatedTabIcon from "@/components/animated-icon";
import { Tabs } from "expo-router";
import { useState } from "react";
import { tabsDetails } from "../../../constant/tabData";
import "../../global.css";

export default function TabsLayout() {
  const [bounceCounts, setBounceCounts] = useState<Record<string, number>>({});

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        freezeOnBlur: true,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#873F30",
        tabBarInactiveTintColor: "#49352D",
        tabBarStyle: {
          position: "absolute",
          backgroundColor: "#FDFCFB",
          borderTopWidth: 1,
          borderTopColor: "#EEF4ED",
          elevation: 0,
          padding: 0,
          paddingBottom: 0,
          marginHorizontal: 30,
          marginBottom: 20,
          borderRadius: 100,
          height: 60,
        },
      }}
    >
      {tabsDetails.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          listeners={{
            tabPress: () => {
              setBounceCounts((prev) => ({
                ...prev,
                [tab.name]: (prev[tab.name] ?? 0) + 1,
              }));
            },
          }}
          options={{
            title: tab.title,
            tabBarLabel: tab.title,
            tabBarIcon: ({ focused, color }) => (
              <AnimatedTabIcon
                name={focused ? tab.icon.focused : tab.icon.unfocused}
                color={focused ? tab.color.focused : tab.color.unfocused}
                bounce={bounceCounts[tab.name] ?? 0}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
