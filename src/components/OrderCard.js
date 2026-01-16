import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function OrderCard({ order, onPress }) {
  const total = order.items.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View style={styles.rowBetween}>
        <Text style={styles.orderId}>#{order.id}</Text>
        <Text style={styles.type}>{order.type}</Text>
      </View>

      <Text style={styles.name}>{order.customerName}</Text>
      <Text style={styles.mobile}>📞 {order.mobile}</Text>

      <View style={styles.divider} />

      <Text style={styles.total}>₹ {total}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderId: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  type: {
    color: '#FF7A00',
    fontWeight: '600',
  },
  name: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: '500',
  },
  mobile: {
    marginTop: 4,
    color: '#666',
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
});
