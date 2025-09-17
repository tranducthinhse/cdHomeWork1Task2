import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function Task2Screen() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch((error) => console.error(error));
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.text}>User id: {item.userId}</Text>
      <Text style={styles.text}>Id: {item.id}</Text>
      <Text style={styles.text}>Title: {item.title}</Text>
      <Text style={styles.text}>Completed: {item.completed ? 'true' : 'false'}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 60,
    backgroundColor: '#f2f2f2',
  },
  card: {
    backgroundColor: '#d19a66',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    borderWidth: 2,           // ⬅️ viền dày
    borderColor: 'black',     // ⬅️ màu viền đen
    alignItems: 'center',     // ⬅️ căn giữa ngang
    justifyContent: 'center', // ⬅️ căn giữa dọc
  },
  text: {
    textAlign: 'center',      // ⬅️ căn giữa chữ trong mỗi dòng
    fontSize: 14,
    color: '#000',
  },
});
