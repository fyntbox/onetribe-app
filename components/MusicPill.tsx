import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { SkipBack, Play, SkipForward } from 'lucide-react-native';
import { router } from 'expo-router';

const MusicPill = () => {
  return (
    <View style={styles.musicPillShadow}>
      <BlurView intensity={30} tint="light" style={styles.musicPill}>
        <TouchableOpacity 
          style={styles.pillAction}
          onPress={() => router.push('/music-player')}
        >
          <View style={styles.pillArtContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=100&h=100' }} 
              style={styles.pillImage} 
            />
          </View>
          <View style={styles.pillContent}>
            <Text style={styles.pillTitle}>Neon Dreams</Text>
            <Text style={styles.pillSubtitle}>Playing Now</Text>
            <View style={styles.progressBackground}>
              <View style={styles.progressForeground} />
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.pillControls}>
          <TouchableOpacity><SkipBack size={20} color="#000" fill="#000" /></TouchableOpacity>
          <TouchableOpacity style={styles.playButton}>
            <Play size={24} color="#FFF" fill="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity><SkipForward size={20} color="#000" fill="#000" /></TouchableOpacity>
        </View>
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  musicPillShadow: {
    position: 'absolute',
    bottom: 10,
    left: 15,
    right: 15,
    shadowColor: '#D94600',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
    zIndex: 1000,
  },
  musicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#FFF0E0',
  },
  pillAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pillArtContainer: {
    width: 48,
    height: 48,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#D94600',
  },
  pillImage: {
    width: '100%',
    height: '100%',
  },
  pillContent: {
    flex: 1,
    marginLeft: 12,
  },
  pillTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  pillSubtitle: {
    fontSize: 11,
    color: '#666',
  },
  progressBackground: {
    height: 2,
    backgroundColor: '#EAEAEA',
    borderRadius: 1,
    marginTop: 8,
    width: '90%',
  },
  progressForeground: {
    height: 2,
    backgroundColor: '#D94600',
    borderRadius: 1,
    width: '45%',
  },
  pillControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginRight: 2,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D94600',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default MusicPill;
