import { View, TextInput, FlatList, Text } from 'react-native';
import { useState } from 'react';
import ordersData from '../data/orders.json';
import OrderCard from '../components/OrderCard';

export default function OrdersListScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filteredOrders = ordersData.filter(order =>
    order.customerName.toLowerCase().includes(search.toLowerCase()) ||
    order.id.includes(search)
  );

  return (
    <View style={{ padding: 16 }}>
      <TextInput
        placeholder="Search by name or order number"
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() => navigation.navigate('OrderDetails', { order: item })}
          />
        )}
        ListEmptyComponent={<Text>No orders found</Text>}
      />
    </View>
  );
}