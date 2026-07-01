import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  FlatList, 
  SectionList, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  Platform,
  Animated,
  Easing
} from 'react-native';

// ==========================================
// 1. DATA STATIS 
// ==========================================
const DATA_MATKUL = [
  { id: '1', nama: 'Pemrograman Mobile', kode: 'IF-401', sks: 3, dosen: 'Dr. Ahmad Fauzi' },
  { id: '2', nama: 'Basis Data Lanjut', kode: 'IF-312', sks: 3, dosen: 'Dr. Sari Dewi' },
  { id: '3', nama: 'Kecerdasan Buatan', kode: 'IF-405', sks: 3, dosen: 'Dr. Rizal Hakim' },
  { id: '4', nama: 'Jaringan Komputer', kode: 'IF-308', sks: 2, dosen: 'Dr. Putri Indah' },
  { id: '5', nama: 'Rekayasa Perangkat Lunak', kode: 'IF-402', sks: 3, dosen: 'Dr. Hendra Putra' },
];

const DATA_PERTEMUAN = [
  { id: 'p1', matkul: 'Pemrograman Mobile', pertemuan: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2026' },
  { id: 'p2', matkul: 'Basis Data Lanjut', pertemuan: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2026' },
  { id: 'p3', matkul: 'Kecerdasan Buatan', pertemuan: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2026' },
  { id: 'p4', matkul: 'Pemrograman Mobile', pertemuan: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2026' },
  { id: 'p5', matkul: 'Jaringan Komputer', pertemuan: 1, topik: 'OSI Layer', tanggal: '12 Sep 2026' },
];

const DATA_JADWAL = [
  {
    hari: 'Senin',
    data: [
      { id: 'j1', matkul: 'Pemrograman Mobile', ruang: 'Ruang A201', jam: '08.00 - 10.30' },
      { id: 'j2', matkul: 'Kecerdasan Buatan', ruang: 'Ruang B102', jam: '13.00 - 15.30' },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      { id: 'j3', matkul: 'Basis Data Lanjut', ruang: 'Ruang C301', jam: '09.00 - 11.30' },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      { id: 'j5', matkul: 'Rekayasa Perangkat Lunak', ruang: 'Ruang A301', jam: '10.00 - 12.30' },
    ],
  },
];

// ==========================================
// 2. KOMPONEN ANIMASI (MAGIC HAPPENS HERE)
// ==========================================

// Komponen khusus untuk membuat efek list muncul satu per satu dari bawah
const AnimatedCard = ({ children, index }: { children: React.ReactNode, index: number }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100, // Jeda waktu berdasarkan urutan agar munculnya bergiliran
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 100,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      {children}
    </Animated.View>
  );
};

// ==========================================
// 3. KOMPONEN HALAMAN
// ==========================================

const HalamanRingkasan = () => (
  <ScrollView style={styles.pageContainer} showsVerticalScrollIndicator={false}>
    <View style={styles.headerContainer}>
      <Text style={styles.pageTitle}>Ringkasan Matkul</Text>
      <Text style={styles.pageSubtitle}>Mata Kuliah Semester Ini</Text>
    </View>
    <View style={styles.listContainer}>
      {DATA_MATKUL.map((item, index) => (
        <AnimatedCard key={item.id} index={index}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.nama}</Text>
            <Text style={styles.cardSubtitle}>
              {item.kode} • {item.sks} SKS • {item.dosen}
            </Text>
          </View>
        </AnimatedCard>
      ))}
    </View>
  </ScrollView>
);

const HalamanPertemuan = () => {
  const renderItem = ({ item, index }: any) => (
    <AnimatedCard index={index}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{item.matkul}</Text>
        <Text style={styles.cardHighlight}>Pertemuan {item.pertemuan}</Text>
        <Text style={styles.cardSubtitle}>{item.topik} • {item.tanggal}</Text>
      </View>
    </AnimatedCard>
  );

  return (
    <View style={styles.pageContainer}>
      <FlatList
        data={DATA_PERTEMUAN}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <Text style={styles.pageTitle}>Daftar Pertemuan</Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>FlatList implementation</Text>
            </View>
          </View>
        }
        ItemSeparatorComponent={() => <View style={{ height: 2 }} />}
      />
    </View>
  );
};

const HalamanJadwal = () => {
  const renderItem = ({ item, index }: any) => (
    <AnimatedCard index={index}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{item.matkul}</Text>
        <Text style={styles.cardSubtitle}>{item.ruang} • {item.jam}</Text>
      </View>
    </AnimatedCard>
  );

  const renderSectionHeader = ({ section: { hari } }: any) => (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionIndicator} />
      <Text style={styles.sectionHeaderText}>{hari}</Text>
    </View>
  );

  return (
    <View style={styles.pageContainer}>
      <SectionList
        sections={DATA_JADWAL}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        stickySectionHeadersEnabled={true}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <Text style={styles.pageTitle}>Jadwal Mingguan</Text>
          </View>
        }
      />
    </View>
  );
};

// ==========================================
// 4. MAIN APP DENGAN ANIMASI POP-UP & TRANSISI
// ==========================================

export default function App() {
  const [activeTab, setActiveTab] = useState('Halaman1');
  const [showWelcome, setShowWelcome] = useState(true);
  
  // Animasi untuk transisi halaman
  const pageOpacity = useRef(new Animated.Value(0)).current;
  
  // Animasi untuk welcome pop-up
  const welcomeScale = useRef(new Animated.Value(0.5)).current;
  const welcomeOpacity = useRef(new Animated.Value(0)).current;

  // Efek Welcome Pop-up di awal aplikasi dibuka
  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(welcomeOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.spring(welcomeScale, { toValue: 1, friction: 4, useNativeDriver: true })
      ]),
      Animated.delay(1500), // Pop-up tampil selama 1.5 detik
      Animated.timing(welcomeOpacity, { toValue: 0, duration: 500, useNativeDriver: true })
    ]).start(() => setShowWelcome(false));
  }, []);

  // Efek transisi setiap kali tab berubah
  useEffect(() => {
    pageOpacity.setValue(0);
    Animated.timing(pageOpacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'Halaman1': return <HalamanRingkasan />;
      case 'Halaman2': return <HalamanPertemuan />;
      case 'Halaman3': return <HalamanJadwal />;
      default: return <HalamanRingkasan />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4F6F9" />
      
      {/* KONTEN HALAMAN */}
      <Animated.View style={[styles.content, { opacity: pageOpacity }]}>
        {renderContent()}
      </Animated.View>

      {/* FLOATING NAVIGATION */}
      {!showWelcome && (
        <Animated.View style={[styles.bottomNavContainer, { opacity: pageOpacity }]}>
          <View style={styles.bottomNav}>
            <TouchableOpacity style={[styles.navButton, activeTab === 'Halaman1' && styles.navButtonActive]} onPress={() => setActiveTab('Halaman1')} activeOpacity={0.7}>
              <Text style={[styles.navText, activeTab === 'Halaman1' && styles.navTextActive]}>Matkul</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.navButton, activeTab === 'Halaman2' && styles.navButtonActive]} onPress={() => setActiveTab('Halaman2')} activeOpacity={0.7}>
              <Text style={[styles.navText, activeTab === 'Halaman2' && styles.navTextActive]}>Pertemuan</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.navButton, activeTab === 'Halaman3' && styles.navButtonActive]} onPress={() => setActiveTab('Halaman3')} activeOpacity={0.7}>
              <Text style={[styles.navText, activeTab === 'Halaman3' && styles.navTextActive]}>Jadwal</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}

      {/* WELCOME POP-UP OVERLAY */}
      {showWelcome && (
        <View style={styles.welcomeOverlay}>
          <Animated.View style={[styles.welcomeBox, { opacity: welcomeOpacity, transform: [{ scale: welcomeScale }] }]}>
            <Text style={styles.welcomeEmoji}>🚀</Text>
            <Text style={styles.welcomeTitle}>Sistem Jadwal Kuliah</Text>
            <Text style={styles.welcomeText}>Memuat data perkuliahan...</Text>
          </Animated.View>
        </View>
      )}

    </SafeAreaView>
  );
}

// ==========================================
// 5. STYLING DENGAN DESAIN LEBIH PREMIUM
// ==========================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', 
  },
  content: {
    flex: 1,
  },
  pageContainer: {
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 110, 
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 25,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
    letterSpacing: -1,
  },
  pageSubtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 8,
    fontWeight: '500',
  },
  badgeContainer: {
    backgroundColor: '#EEF2FF',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  badgeText: {
    color: '#4F46E5',
    fontSize: 13,
    fontWeight: '800',
  },
  
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 15,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  cardHighlight: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
    marginTop: 4,
  },
  
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingVertical: 15,
    marginTop: 10,
    marginBottom: 10,
  },
  sectionIndicator: {
    width: 5,
    height: 24,
    backgroundColor: '#4F46E5', 
    borderRadius: 5,
    marginRight: 12,
  },
  sectionHeaderText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0F172A',
  },

  bottomNavContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 30 : 20,
    left: 20,
    right: 20,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 30,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 24,
  },
  navButtonActive: {
    backgroundColor: '#4F46E5', 
  },
  navText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#94A3B8',
  },
  navTextActive: {
    color: '#FFFFFF', 
  },

  // STYLING WELCOME POP-UP
  welcomeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  welcomeBox: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 30,
    elevation: 15,
  },
  welcomeEmoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '500',
  }
});