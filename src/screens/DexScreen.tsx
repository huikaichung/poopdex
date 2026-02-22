import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { BRISTOL_SCALE, BristolType } from '../types';

type DexScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Dex'>;
};

// Mock unlocked status - in production, this comes from storage
const UNLOCKED_TYPES: BristolType[] = [4]; // Only Type 4 unlocked by default

export default function DexScreen({ navigation }: DexScreenProps) {
  const types = Object.entries(BRISTOL_SCALE) as [string, typeof BRISTOL_SCALE[BristolType]][];
  const unlockedCount = UNLOCKED_TYPES.length;
  const totalCount = 7;
  const completionRate = Math.round((unlockedCount / totalCount) * 100);

  return (
    <ScrollView style={styles.container}>
      {/* Progress Header */}
      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>圖鑑完成度</Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {unlockedCount} / {totalCount} 已解鎖 ({completionRate}%)
        </Text>
      </View>

      {/* Collection Grid */}
      <View style={styles.grid}>
        {types.map(([typeKey, info]) => {
          const typeNum = parseInt(typeKey) as BristolType;
          const isUnlocked = UNLOCKED_TYPES.includes(typeNum);
          
          return (
            <TouchableOpacity 
              key={typeKey}
              style={[styles.card, !isUnlocked && styles.cardLocked]}
              disabled={!isUnlocked}
            >
              <View style={styles.cardContent}>
                <Text style={styles.cardEmoji}>
                  {isUnlocked ? info.emoji : '❓'}
                </Text>
                <Text style={[styles.cardName, !isUnlocked && styles.textLocked]}>
                  {isUnlocked ? info.funName : '???'}
                </Text>
                <Text style={[styles.cardType, !isUnlocked && styles.textLocked]}>
                  Type {typeNum}
                </Text>
                {isUnlocked ? (
                  <View style={styles.unlockedBadge}>
                    <Text style={styles.unlockedText}>已解鎖</Text>
                  </View>
                ) : (
                  <View style={styles.lockedBadge}>
                    <Text style={styles.lockedText}>🔒 未解鎖</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Special Items Section */}
      <View style={styles.specialSection}>
        <Text style={styles.sectionTitle}>🌟 特殊發現</Text>
        <Text style={styles.sectionHint}>在便便中發現特殊物品來解鎖！</Text>
        
        <View style={styles.specialGrid}>
          <SpecialItem emoji="🍄" name="金針菇" unlocked={false} />
          <SpecialItem emoji="🌽" name="玉米" unlocked={false} />
          <SpecialItem emoji="🌶️" name="辣椒" unlocked={false} />
          <SpecialItem emoji="🥜" name="堅果" unlocked={false} />
        </View>
      </View>

      {/* Hint */}
      <View style={styles.hintCard}>
        <Text style={styles.hintEmoji}>💡</Text>
        <Text style={styles.hintText}>
          每種便便都是獨特的！持續記錄來解鎖所有圖鑑吧！
        </Text>
      </View>

      {/* CTA */}
      <TouchableOpacity 
        style={styles.ctaButton}
        onPress={() => navigation.navigate('Camera')}
      >
        <Text style={styles.ctaText}>📸 開始收集</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function SpecialItem({ emoji, name, unlocked }: { emoji: string; name: string; unlocked: boolean }) {
  return (
    <View style={[styles.specialItem, !unlocked && styles.specialItemLocked]}>
      <Text style={styles.specialEmoji}>{unlocked ? emoji : '❓'}</Text>
      <Text style={[styles.specialName, !unlocked && styles.textLocked]}>
        {unlocked ? name : '???'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    padding: 15,
  },
  progressCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  progressTitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#333',
    borderRadius: 4,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8b5cf6',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 25,
  },
  card: {
    width: '48%',
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    overflow: 'hidden',
  },
  cardLocked: {
    opacity: 0.6,
  },
  cardContent: {
    padding: 20,
    alignItems: 'center',
  },
  cardEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  cardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  cardType: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },
  textLocked: {
    color: '#555',
  },
  unlockedBadge: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  unlockedText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  lockedBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  lockedText: {
    color: '#666',
    fontSize: 11,
  },
  specialSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  sectionHint: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  specialGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  specialItem: {
    width: '23%',
    backgroundColor: '#1a1a2e',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  specialItemLocked: {
    opacity: 0.5,
  },
  specialEmoji: {
    fontSize: 30,
    marginBottom: 8,
  },
  specialName: {
    fontSize: 12,
    color: '#fff',
  },
  hintCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  hintEmoji: {
    fontSize: 24,
    marginRight: 15,
  },
  hintText: {
    flex: 1,
    fontSize: 14,
    color: '#888',
    lineHeight: 20,
  },
  ctaButton: {
    backgroundColor: '#8b5cf6',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  ctaText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
