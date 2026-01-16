import { createStackNavigator } from '@react-navigation/stack';
import OrdersListScreen from '../screens/OrdersListScreen';
import OrderDetailScreen from '../screens/OrderDetailScreen';

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Orders" component={OrdersListScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailScreen} />
    </Stack.Navigator>
  );
}