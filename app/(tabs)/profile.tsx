import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { Settings, Plus, Play, Music, Users, MessageSquare } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import MusicPill from '@/components/MusicPill';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('Posts');

  const posts = [
    { id: '1', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop' },
    { id: '2', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
    { id: '3', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    { id: '4', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
    { id: '5', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop' },
    { id: '6', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop' },
    { id: '7', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop' },
    { id: '8', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop' },
    { id: '9', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&h=400&fit=crop' },
  ];

  const videos = [
    { id: '1', title: 'Studio Session V1', views: '2.4k', image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400' },
    { id: '2', title: 'Midnight Jam', views: '1.8k', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400' },
    { id: '3', title: 'Live Performance', views: '5.2k', image: 'https://images.unsplash.com/photo-1514525253361-bee8718a74a2?w=400' },
  ];

  const beats = [
    { id: '1', name: 'Dark Phonk King', length: '2:45', bpm: '140', image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400' },
    { id: '2', name: 'Lofi Chill Hop', length: '3:12', bpm: '90', image: 'https://images.unsplash.com/photo-1459749411177-042180ceea72?w=400' },
    { id: '3', name: 'Drill Session 01', length: '2:30', bpm: '142', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400' },
  ];

  const mentions = [
    { id: '1', user: 'josh_beatz', text: 'Bro this drop is insane! 🔥', image: 'https://i.pravatar.cc/100?u=josh' },
    { id: '2', user: 'kieron_music', text: 'Loved the mixing on the latest track.', image: 'https://i.pravatar.cc/100?u=kieron' },
    { id: '3', user: 'tribe_queen', text: 'When is the next live session?', image: 'https://i.pravatar.cc/100?u=queen' },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Posts':
        return (
          <View style={styles.grid}>
            {posts.map(post => (
              <TouchableOpacity key={post.id} style={styles.gridItem}>
                <Image source={{ uri: post.image }} style={styles.gridImage} />
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'Videos':
        return (
          <View style={styles.listContent}>
            {videos.map(item => (
              <TouchableOpacity key={item.id} style={styles.listItem}>
                <Image source={{ uri: item.image }} style={styles.listImage} />
                <View style={[styles.overlay, styles.playOverlay]}>
                    <Play size={24} color="#FFF" fill="#FFF" />
                </View>
                <View style={styles.listTextContent}>
                    <Text style={styles.listTitle}>{item.title}</Text>
                    <Text style={styles.listSubtitle}>{item.views} views</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'Beats':
        return (
          <View style={styles.listContent}>
            {beats.map(item => (
              <TouchableOpacity key={item.id} style={styles.beatItem}>
                <Image source={{ uri: item.image }} style={styles.beatImage} />
                <View style={styles.beatInfo}>
                    <Text style={styles.beatTitle}>{item.name}</Text>
                    <Text style={styles.beatSubtitle}>{item.length} • {item.bpm} BPM</Text>
                </View>
                <TouchableOpacity style={styles.beatPlayBtn}>
                    <Play size={18} color="#D94600" fill="#D94600" />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        );
      case 'Mentions':
        return (
          <View style={styles.listContent}>
            {mentions.map(item => (
              <View key={item.id} style={styles.mentionItem}>
                <Image source={{ uri: item.image }} style={styles.mentionAvatar} />
                <View style={styles.mentionInfo}>
                    <Text style={styles.mentionUser}>{item.user}</Text>
                    <Text style={styles.mentionText}>{item.text}</Text>
                </View>
                <TouchableOpacity>
                    <MessageSquare size={20} color="#D94600" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity onPress={() => router.push('/settings')}>
          <Settings size={28} color="#666" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/300?u=maven' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.plusIcon}>
              <Plus size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>@music_maven</Text>
          <Text style={styles.bio}>Vibe Architect | Beats & Treats</Text>

          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>1.2k</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>850</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
        </View>

        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
            {['Posts', 'Videos', 'Beats', 'Mentions'].map(tab => (
              <TouchableOpacity 
                key={tab} 
                style={[styles.tab, activeTab === tab && styles.activeTab]}
                onPress={() => setActiveTab(tab)}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <View style={styles.tabUnderline} />
        </View>

        <View style={styles.tabContentArea}>
          {renderTabContent()}
        </View>
      </ScrollView>

      <MusicPill />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333',
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 25,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#F5F5F5',
  },
  plusIcon: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#D94600',
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 4,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 15,
    alignItems: 'center',
    width: width * 0.8,
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E0E0E0',
  },
  tabsContainer: {
    marginTop: 10,
  },
  tabsScroll: {
    paddingHorizontal: 20,
    gap: 20,
    paddingBottom: 15,
  },
  tab: {
    paddingBottom: 5,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#D94600',
  },
  tabText: {
    fontSize: 16,
    color: '#999',
    fontWeight: '600',
  },
  activeTabText: {
    color: '#1A1A1A',
    fontWeight: '800',
  },
  tabContentArea: {
    marginTop: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '33.33%',
    aspectRatio: 1,
    padding: 1,
  },
  gridImage: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    backgroundColor: '#F9F9F9',
    borderRadius: 15,
    marginBottom: 15,
    overflow: 'hidden',
    height: 80,
    alignItems: 'center',
  },
  listImage: {
    width: 100,
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    left: 40,
    top: 28,
  },
  listTextContent: {
    flex: 1,
    paddingHorizontal: 15,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  listSubtitle: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  beatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0E6',
    padding: 12,
    borderRadius: 15,
    marginBottom: 12,
  },
  beatImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
  },
  beatInfo: {
    flex: 1,
    marginLeft: 15,
  },
  beatTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  beatSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  beatPlayBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D94600',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  mentionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  mentionAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  mentionInfo: {
    flex: 1,
    marginLeft: 15,
    marginRight: 10,
  },
  mentionUser: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  mentionText: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabUnderline: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginTop: 0,
  },
});

export default ProfileScreen;
