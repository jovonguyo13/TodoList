import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import CatalogScreen from "./screens/CatalogScreen";
import DetailsScreen from "./screens/DetailsScreen";
import HomeScreen from "./screens/HomeScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: "#007AFF" },
          headerTintColor: "#fff",
        }}
      >
        {/* @ts-ignore */}
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Welcome" }}
        />

        {/* @ts-ignore */}
        <Stack.Screen
          name="Catalog"
          component={CatalogScreen}
          options={{ title: "Movie Catalog" }}
        />

        {/* @ts-ignore */}
        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{ title: "Movie Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
