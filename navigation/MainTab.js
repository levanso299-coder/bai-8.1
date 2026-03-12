import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

export default function MainTab() {
  return (
    <Tab.Navigator>
      <Tab.Screen 
        name="Explorer"
        component={HomeScreen}
      />

      <Tab.Screen 
        name="Account"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
}