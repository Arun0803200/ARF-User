import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from "./Components/HomeScreenComponent";
import ProfileEditScreen from "./Components/ProfileEditScreenComponent";
import PlaceBidScreen from "./Components/PlaceBidScreenComponent";

/* ---------------- NAVIGATION ---------------- */
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="EditProfile" component={ProfileEditScreen} />
        <Stack.Screen name="PlaceBid" component={PlaceBidScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
