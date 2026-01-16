import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function OrderDetailScreen({ route }) {
  const { order } = route.params;

  const total = order.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.orderId}>Order #{order.id}</Text>
      <Text style={styles.customer}>
        {order.customerName} • {order.mobile}
      </Text>

      <View style={styles.card}>
        <FlatList
          data={order.items}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text>
                {item.qty} × ₹{item.price}
              </Text>
            </View>
          )}
        />
      </View>

      <Text style={styles.total}>Total: ₹ {total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  orderId: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  customer: {
    color: '#666',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    elevation: 3,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  itemName: {
    fontWeight: '500',
  },
  total: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    textAlign: 'right',
  },
});
