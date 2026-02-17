import React, { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const kadro = [
  { ad: 'Kante', enerjiRenk: 'green', guc: 88, foti: require('./foto/kante.jfif') },
  { ad: 'Talisca', enerjiRenk: 'green', guc: 91, foti: require('./foto/talisca.jfif') },
  { ad: 'Asensio', enerjiRenk: 'green', guc: 94, foti: require('./foto/asensio.jfif') },
  { ad: 'Çağlar', enerjiRenk: 'red', guc: 45, foti: require('./foto/caglar.jfif') },
  { ad: 'Kerem', enerjiRenk: 'orange', guc: 73, foti: require('./foto/kerem.jfif') },
  { ad: 'Guendouzi', enerjiRenk: 'orange', guc: 79, foti: require('./foto/guendouzi.jfif') },
  { ad: 'Skrinar', enerjiRenk: 'green', guc: 95, foti: require('./foto/skrinar.jfif') },
  { ad: 'Semedo', enerjiRenk: 'orange', guc: 79, foti: require('./foto/semedo.jfif') },
  { ad: 'Mert Müldür', enerjiRenk: 'orange', guc: 79, foti: require('./foto/mertmuldur.jfif') },
  { ad: 'Ederson', enerjiRenk: 'green', guc: 85, foti: require('./foto/ederson.jfif') },
];

export default function App() {
  const [secilenIndex, setSecilenIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const secilenFutbolcu = useMemo(() => kadro[secilenIndex], [secilenIndex]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Futbolcu Seç (Dropdown)</Text>

      <Pressable style={styles.dropdownButton} onPress={() => setDropdownOpen(true)}>
        <Text style={styles.dropdownButtonText}>{secilenFutbolcu.ad}</Text>
      </Pressable>

      <Modal visible={dropdownOpen} transparent animationType="fade" onRequestClose={() => setDropdownOpen(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => setDropdownOpen(false)}>
          <View style={styles.modalCard}>
            <ScrollView>
              {kadro.map((futbolcu, index) => (
                <Pressable
                  key={futbolcu.ad}
                  style={styles.optionButton}
                  onPress={() => {
                    setSecilenIndex(index);
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={styles.optionText}>{futbolcu.ad}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>

      <View style={styles.kart}>
        <Image source={secilenFutbolcu.foti} style={styles.image} resizeMode="cover" />

        <View style={styles.enerjiBar}>
          <View
            style={[
              styles.enerji,
              {
                width: `${secilenFutbolcu.guc}%`,
                backgroundColor: secilenFutbolcu.enerjiRenk,
              },
            ]}
          />
        </View>

        <Text style={styles.aciklama}>{`${secilenFutbolcu.ad} gücü: ${secilenFutbolcu.guc}`}</Text>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
  },
  dropdownButton: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  dropdownButtonText: {
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    maxHeight: 360,
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  optionButton: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
  },
  kart: {
    width: '100%',
    maxWidth: 320,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  image: {
    width: 270,
    height: 300,
    borderRadius: 6,
  },
  enerjiBar: {
    width: '100%',
    height: 20,
    backgroundColor: '#eee',
    marginVertical: 10,
    borderRadius: 4,
    overflow: 'hidden',
  },
  enerji: {
    height: '100%',
  },
  aciklama: {
    fontSize: 16,
    fontWeight: '500',
  },
});
