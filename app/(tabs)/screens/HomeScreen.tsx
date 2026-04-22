import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeout = setTimeout(() => {
      setMessage('');
    }, 2500);

    return () => clearTimeout(timeout);
  }, [message]);

  const handleReserve = () => {
    setMessage(`Table reserved for ${name.trim() || 'Guest'}!`);
  };

  const handleMenu = () => {
    setMessage('Viewing menu items...');
  };

  return (
    <ScrollView style={styles.container}>
      {message ? (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>{message}</Text>
        </View>
      ) : null}

      <View style={styles.header}>
        <Text style={styles.title}>Delicious Bites</Text>
        <Text style={styles.subtitle}>Open: 10:00 AM - 10:00 PM</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Menu</Text>
        <Text>Pizza | Burger | Pasta</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reserve a Table</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleReserve}>
          <Text style={styles.buttonText}>Reserve Table</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleMenu}>
          <Text style={styles.buttonText}>View Menu</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Us</Text>
        <Text>Cagayan de Oro City</Text>
        <Text>0912-345-6789</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8f8f8',
    padding: 15,
  },
  notice: {
    backgroundColor: '#fff3e8',
    borderColor: '#e67e22',
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 16,
    padding: 12,
  },
  noticeText: {
    color: '#a04f05',
    fontWeight: '600',
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#d35400',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
  },
  section: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
  buttonContainer: {
    gap: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#e67e22',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
