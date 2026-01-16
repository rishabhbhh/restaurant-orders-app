import { View, Text, FlatList } from 'react-native';

export default function OrderDetailScreen({ route }) {
  const { order } = route.params;

  const total = order.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <View style={{ padding: 16 }}>
      <Text>Order #{order.id}</Text>
      <Text>{order.customerName} ({order.mobile})</Text>

      <FlatList
        data={order.items}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text>{item.name} - {item.qty} x ₹{item.price}</Text>
        )}
      />

      <Text style={{ marginTop: 10, fontWeight: 'bold' }}>
        Total: ₹{total}
      </Text>
    </View>
  );
}