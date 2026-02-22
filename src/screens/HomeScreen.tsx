import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.emoji}>💩</Text>
        <Text style={styles.title}>PoopDex</Text>
        <Text style={styles.subtitle}>收集你的便便冒險</Text>
      </View>

      {/* Main Actions */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.mainButton}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.mainButtonEmoji}>📸</Text>
          <Text style={styles.mainButtonText}>開始分析</Text>
          <Text style={styles.mainButtonHint}>拍下你的便便，讓 AI 幫你檢查健康！</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={() => navigation.navigate('Dex')}
        >
          <Text style={styles.secondaryButtonText}>📖 便便圖鑑</Text>
        </TouchableOpacity>
      </View>

      {/* Stats Preview */}
      <View style={styles.statsPreview}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>總分析</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0%</Text>
          <Text style={styles.statLabel}>圖鑑完成度</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>連續天數</Text>
        </View>
      </View>

      {/* Tagline */}
      <Text style={styles.tagline}>
        把上廁所變成一場冒險 🚀
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#888',
  },
  actions: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  mainButton: {
    backgroundColor: '#8b5cf6',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
  },
  mainButtonEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  mainButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  mainButtonHint: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  secondaryButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  statsPreview: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    marginVertical: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8b5cf6',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  tagline: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    marginBottom: 20,
  },
});
