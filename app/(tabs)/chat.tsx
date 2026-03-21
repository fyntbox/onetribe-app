import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  Dimensions,
  Platform,
} from 'react-native';
import { 
  Search, 
  Plus, 
  SkipBack, 
  Play, 
  SkipForward 
} from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import MusicPill from '@/components/MusicPill';

const ChatScreen = () => {
  const stories = [
    { id: '1', name: 'Your Story', image: 'https://i.pravatar.cc/150?u=me', isMe: true },
    { id: '2', name: 'viji_deva', image: 'https://i.pravatar.cc/150?u=2', hasStory: true },
    { id: '3', name: 'kieron_d', image: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'john_dove', image: 'https://i.pravatar.cc/150?u=4', hasStory: true },
    { id: '5', name: 'karenlee', image: 'https://i.pravatar.cc/150?u=5', hasStory: true },
    { id: '6', name: 'rosie', image: 'https://i.pravatar.cc/150?u=6' },
  ];

  const messages = [
    { id: '1', name: 'Beat Bunch', message: 'Welcome to Beat Bunch! New track just dropped! 🎧', image: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?w=400', hasStory: true },
    { id: '2', name: 'joshua_l', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=8', unread: 15 },
    { id: '3', name: 'andrewww_', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=9' },
    { id: '4', name: 'rizz_rame', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=10' },
    { id: '5', name: 'john_william', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=11', hasStory: true },
    { id: '6', name: 'abe_vlog', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=12' },
    { id: '7', name: 'jessica_jr', message: 'Have a nice day, bro!', image: 'https://i.pravatar.cc/150?u=13' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>Stories & Messages</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.storiesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.storiesList}>
            {stories.map(item => (
              <View key={item.id} style={styles.storyContainer}>
                <View style={[styles.avatarContainer, item.hasStory && styles.storyBorder]}>
                  <Image source={{ uri: item.image }} style={styles.avatar} />
                  {item.isMe && (
                    <View style={styles.addIcon}>
                      <Plus size={10} color="#FFF" />
                    </View>
                  )}
                </View>
                <Text style={styles.storyName} numberOfLines={1}>{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.searchContainer}>
          <Search size={20} color="#999" />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search your people" 
            placeholderTextColor="#999"
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <View style={{ paddingBottom: 100 }}>
            {messages.map(item => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.msgItem}
                onPress={() => router.push(item.id === '1' ? '/music-player?tab=chat' : '/direct-message')}
              >
                <View style={[styles.msgAvatarContainer, item.hasStory && styles.storyBorder]}>
                  <Image source={{ uri: item.image }} style={styles.msgAvatar} />
                </View>
                <View style={styles.msgContent}>
                  <Text style={styles.msgName}>{item.name}</Text>
                  <Text style={styles.msgSnippet}>{item.message}</Text>
                </View>
                {item.unread && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>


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
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 0,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#333',
  },
  content: {
    flex: 1,
  },
  storiesWrapper: {
    height: 90,
  },
  storiesList: {
    paddingHorizontal: 20,
    paddingBottom: 0,
    gap: 12,
  },
  storyContainer: {
    alignItems: 'center',
    width: 72,
  },
  avatarContainer: {
    width: 66,
    height: 66,
    borderRadius: 8,
    padding: 2,
    position: 'relative',
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyBorder: {
    borderWidth: 2,
    borderColor: '#D94600',
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 6,
  },
  addIcon: {
    position: 'absolute',
    bottom: -4,
    backgroundColor: '#007AFF',
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyName: {
    fontSize: 12,
    marginTop: 4,
    color: '#666',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 52,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  msgItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  msgAvatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    padding: 2,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  msgAvatar: {
    width: 54,
    height: 54,
    borderRadius: 6,
  },
  msgContent: {
    flex: 1,
    marginLeft: 15,
  },
  msgName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  msgSnippet: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  unreadBadge: {
    backgroundColor: '#FFF0E6',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadText: {
    color: '#D94600',
    fontSize: 12,
    fontWeight: '900',
  },
  musicPillShadow: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    shadowColor: '#D94600',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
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

export default ChatScreen;
