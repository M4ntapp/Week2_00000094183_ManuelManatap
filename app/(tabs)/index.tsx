import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  // Data profil mahasiswa (Silahkan sesuaikan NIM dan Nama)
  const dataMahasiswa = [
    { id: '1', nama: 'Manuel Manatap', nim: '00000094183', foto: 'https://i.pravatar.cc/150?u=manuel' },
    { id: '2', nama: 'Totti Fawwaz', nim: '00000095960', foto: 'https://i.pravatar.cc/150?u=atan' },
    { id: '3', nama: 'Sebastian Obert', nim: '00000095634', foto: 'https://i.pravatar.cc/150?u=farion' },
    { id: '4', nama: 'Jansen Caesar', nim: '00000095628', foto: 'https://i.pravatar.cc/150?u=john' },
    { id: '5', nama: 'Osmond Pardamean', nim: '00000094558', foto: 'https://i.pravatar.cc/150?u=jane' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* ScrollView agar halaman bisa di-scroll ke bawah sesuai Modul 2 */}
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Daftar Profil Mahasiswa</Text>
        
        {dataMahasiswa.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.foto }} style={styles.image} />
            <Text style={styles.name}>{item.nama}</Text>
            <Text style={styles.nim}>{item.nim}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 60, // Jarak dari atas
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#000',
  },
  card: {
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 10,
    backgroundColor: '#eee',
    borderRadius: 0, // Dibuat kotak sesuai contoh PDF
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  nim: {
    fontSize: 14,
    color: '#666',
  },
});