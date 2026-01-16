import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OrdersListScreen from '../screens/OrdersListScreen';
import OrderDetailScreen from '../screens/OrderDetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Orders" component={OrdersListScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailScreen} />
    </Stack.Navigator>
  );
}
