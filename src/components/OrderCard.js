import { View, Text, TouchableOpacity } from 'react-native';

export default function OrderCard({ order, onPress }) {
  const total = order.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <TouchableOpacity onPress={onPress} style={{ padding: 12, borderWidth: 1, marginBottom: 8 }}>
      <Text>Order #{order.id}</Text>
      <Text>Type: {order.type}</Text>
      <Text>Name: {order.customerName}</Text>
      <Text>Mobile: {order.mobile}</Text>
      <Text>Total: ₹{total}</Text>
    </TouchableOpacity>
  );
}