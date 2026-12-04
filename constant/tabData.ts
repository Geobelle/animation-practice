import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";

type IconName = ComponentProps<typeof Ionicons>["name"];

type TabDetails = {
  name: string;
  title: string;
  icon: {
    focused: IconName;
    unfocused: IconName;
  };
  color: {
    focused: string;
    unfocused: string;
  };
};

export const tabsDetails: TabDetails[] = [
  {
    name: "index",
    title: "Home",
    icon: {
      focused: "home",
      unfocused: "home-outline",
    },
    color: {
      focused: "#873F30",
      unfocused: "#49352D",
    },
  },
  {
    name: "recipes",
    title: "Recipes",
    icon: {
      focused: "book",
      unfocused: "book-outline",
    },
    color: {
      focused: "#873F30",
      unfocused: "#49352D",
    },
  },
  {
    name: "stories",
    title: "Stories",
    icon: {
      focused: "library",
      unfocused: "library-outline",
    },
    color: {
      focused: "#873F30",
      unfocused: "#49352D",
    },
  },
  {
    name: "saved",
    title: "Saved",
    icon: {
      focused: "heart",
      unfocused: "heart-outline",
    },
    color: {
      focused: "#873F30",
      unfocused: "#49352D",
    },
  },

  {
    name: "profile",
    title: "Profile",
    icon: {
      focused: "person",
      unfocused: "person-outline",
    },
    color: {
      focused: "#873F30",
      unfocused: "#49352D",
    },
  },
];
