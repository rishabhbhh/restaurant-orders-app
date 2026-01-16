import { View, TextInput, FlatList, Text, StyleSheet } from 'react-native';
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
    <View style={styles.container}>
      <TextInput
        placeholder="🔍 Search by name or order number"
        value={search}
        onChangeText={setSearch}
        style={styles.search}
        placeholderTextColor="black"
      />

      <FlatList
        data={filteredOrders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <OrderCard
            order={item}
            onPress={() =>
              navigation.navigate('OrderDetails', { order: item })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>No orders found</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  search: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  empty: {
    textAlign: 'center',
    marginTop: 40,
    color: '#777',
  },
});
