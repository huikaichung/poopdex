import { StyleSheet, View, Text, TouchableOpacity, Image, ScrollView, Share, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { PoopAnalysis, BRISTOL_SCALE } from '../types';
import { analyzePoop } from '../lib/analyze';

type ResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Result'>;
  route: RouteProp<RootStackParamList, 'Result'>;
};

export default function ResultScreen({ navigation, route }: ResultScreenProps) {
  const { imageUri } = route.params;
  const [analysis, setAnalysis] = useState<PoopAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    runAnalysis();
  }, []);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      // In production, convert image to base64 and send to API
      const result = await analyzePoop(imageUri);
      setAnalysis(result);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (!analysis) return;
    
    try {
      await Share.share({
        message: `我的便便是 ${analysis.funName}！健康分數 ${analysis.healthScore} 分 💩\n${analysis.comment}\n\n#PoopDex #便便圖鑑`,
      });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8b5cf6" />
        <Text style={styles.loadingEmoji}>💩</Text>
        <Text style={styles.loadingText}>AI 正在分析你的便便...</Text>
        <Text style={styles.loadingHint}>這可能需要幾秒鐘</Text>
      </View>
    );
  }

  if (!analysis) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorEmoji}>😵</Text>
        <Text style={styles.errorText}>分析失敗</Text>
        <TouchableOpacity style={styles.retryButton} onPress={() => navigation.goBack()}>
          <Text style={styles.retryButtonText}>重新拍攝</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const bristolInfo = BRISTOL_SCALE[analysis.bristolType];
  const healthColor = 
    analysis.healthStatus === 'excellent' ? '#22c55e' :
    analysis.healthStatus === 'good' ? '#84cc16' :
    analysis.healthStatus === 'fair' ? '#eab308' : '#ef4444';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Image Preview */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUri }} style={styles.image} />
        <View style={[styles.healthBadge, { backgroundColor: healthColor }]}>
          <Text style={styles.healthScore}>{analysis.healthScore}</Text>
          <Text style={styles.healthLabel}>分</Text>
        </View>
      </View>

      {/* Result Card */}
      <View style={styles.resultCard}>
        <Text style={styles.bristolEmoji}>{bristolInfo.emoji}</Text>
        <Text style={styles.funName}>{analysis.funName}</Text>
        <Text style={styles.bristolType}>Bristol Type {analysis.bristolType}</Text>
        <Text style={styles.healthDesc}>{bristolInfo.health}</Text>
      </View>

      {/* Comment */}
      <View style={styles.commentCard}>
        <Text style={styles.commentTitle}>AI 評語</Text>
        <Text style={styles.comment}>"{analysis.comment}"</Text>
      </View>

      {/* Detected Items */}
      {analysis.detectedItems.length > 0 && (
        <View style={styles.itemsCard}>
          <Text style={styles.itemsTitle}>發現的東西</Text>
          <View style={styles.itemsList}>
            {analysis.detectedItems.map((item, index) => (
              <View key={index} style={styles.itemBadge}>
                <Text style={styles.itemText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.shareButtonText}>📤 分享給朋友</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.dexButton}
          onPress={() => navigation.navigate('Dex')}
        >
          <Text style={styles.dexButtonText}>📖 查看圖鑑</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.newButton}
          onPress={() => navigation.replace('Camera')}
        >
          <Text style={styles.newButtonText}>📸 再來一張</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        style={styles.homeButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.homeButtonText}>🏠 回首頁</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1a',
  },
  content: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingEmoji: {
    fontSize: 60,
    marginVertical: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 10,
  },
  loadingHint: {
    fontSize: 14,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#0f0f1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 250,
    backgroundColor: '#1a1a2e',
  },
  healthBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  healthScore: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  healthLabel: {
    fontSize: 12,
    color: '#fff',
  },
  resultCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    marginBottom: 15,
  },
  bristolEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  funName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  bristolType: {
    fontSize: 14,
    color: '#888',
    marginBottom: 10,
  },
  healthDesc: {
    fontSize: 16,
    color: '#8b5cf6',
  },
  commentCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  },
  commentTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  comment: {
    fontSize: 18,
    color: '#fff',
    fontStyle: 'italic',
    lineHeight: 26,
  },
  itemsCard: {
    backgroundColor: '#1a1a2e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  itemsTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  itemsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  itemBadge: {
    backgroundColor: '#8b5cf6',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  itemText: {
    color: '#fff',
    fontSize: 14,
  },
  actions: {
    gap: 12,
    marginBottom: 15,
  },
  shareButton: {
    backgroundColor: '#8b5cf6',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dexButton: {
    backgroundColor: '#1a1a2e',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  dexButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  newButton: {
    backgroundColor: '#1a1a2e',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  newButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  homeButton: {
    alignItems: 'center',
    padding: 15,
  },
  homeButtonText: {
    color: '#666',
    fontSize: 14,
  },
});
