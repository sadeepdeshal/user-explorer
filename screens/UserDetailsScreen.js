import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UserDetailsScreen({ route }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{user.name}</Text>
      <Text style={styles.item}>Email: {user.email}</Text>
      <Text style={styles.item}>Phone: {user.phone}</Text>
      <Text style={styles.item}>Website: {user.website}</Text>
      <Text style={styles.item}>
        Address: {user.address.street}, {user.address.city}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  item: { fontSize: 16, marginBottom: 6 },
});
