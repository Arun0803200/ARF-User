import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from "./Components/HomeScreenComponent";
import ProfileEditScreen from "./Components/ProfileEditScreenComponent";
import PlaceBidScreen from "./Components/PlaceBidScreenComponent";
import UserListScreen from "./Components/UserListScreenComponent";
import ChitListScreen from "./Components/ChitScreenComponent";
import AddUserScreen from './Components/AddUserScreenComponent';
import AddChitScreen from './Components/AddChitScreenComponent';
import FaqListScreen from './Components/FaQListScreenComponent';
import NotificationListScreen from './Components/NotificationScreenComponent';
import LoginScreen from './Components/LoginScreenComponent';
import UpdateChitScreen from './Components/UpdateChitScreenComponent';
import UpdateUserScreen from './Components/UpdateUserScreenComponent';
/* ---------------- NAVIGATION ---------------- */
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="EditProfile" component={ProfileEditScreen} />
        <Stack.Screen name="PlaceBid" component={PlaceBidScreen} />
        <Stack.Screen name="UserList" component={UserListScreen} />
        <Stack.Screen name="ChitList" component={ChitListScreen} />
        <Stack.Screen name="AddUser" component={AddUserScreen} />
        <Stack.Screen name="AddChit" component={AddChitScreen} />
        <Stack.Screen name="FAQ" component={FaqListScreen} />
        <Stack.Screen name="Notifications" component={NotificationListScreen} />
        <Stack.Screen name="UpdateChit" component={UpdateChitScreen} />
        <Stack.Screen name="UpdateUser" component={UpdateUserScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
