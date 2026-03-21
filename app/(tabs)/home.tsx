import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  Dimensions,
} from 'react-native';
import { Bell, Edit3, Music as MusicIcon, Heart, MessageSquare, Send, Headphones, MoreHorizontal } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import MusicPill from '@/components/MusicPill';

const { width } = Dimensions.get('window');

const FeedScreen = () => {
  const [activeTab, setActiveTab] = useState('feeds');

  const PostActions = () => (
    <View style={styles.postActionsBar}>
      <View style={styles.leftActions}>
        <TouchableOpacity style={styles.actionItem}>
          <Heart size={24} color="#666" />
          <Text style={styles.actionCount}>1.2k</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem}>
          <MessageSquare size={24} color="#666" />
          <Text style={styles.actionCount}>45</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionItem}>
          <Send size={24} color="#666" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity>
        <MoreHorizontal size={24} color="#666" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>
          <Text style={{ color: '#D94600' }}>One</Text><Text style={{ color: '#000' }}>tribe</Text>
        </Text>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/create-post')}
          >
            <Edit3 size={24} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/notifications')}
          >
            <Bell size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.filters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          <TouchableOpacity 
            style={[styles.filterPill, activeTab === 'feeds' ? styles.activePill : styles.inactivePill]}
            onPress={() => setActiveTab('feeds')}
          >
            <Text style={activeTab === 'feeds' ? styles.activePillText : styles.inactivePillText}>Feeds</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterPill, activeTab === 'following' ? styles.activePill : styles.inactivePill]}
            onPress={() => setActiveTab('following')}
          >
            <Text style={activeTab === 'following' ? styles.activePillText : styles.inactivePillText}>People you Follow</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {activeTab === 'feeds' ? (
          <>
            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.userInfo}>
                  <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' }} 
                    style={styles.avatar} 
                  />
                  <View>
                    <Text style={styles.userName}>rebecca_smith</Text>
                    <View style={styles.musicTag}>
                      <MusicIcon size={12} color="#D94600" />
                      <Text style={styles.musicText}>Beyond the wall <Text style={{fontWeight: '400'}}>by Mikey</Text></Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followText}>Follow</Text>
                </TouchableOpacity>
              </View>

              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80' }} 
                style={styles.postImage} 
              />

              <PostActions />

              <View style={styles.postFooter}>
                <Text style={styles.caption}>
                  In a world where so many things are temporary, I feel like the luckiest person to have found something that feels so permanent... ❤️
                </Text>
                <View style={styles.hashtags}>
                  <Text style={styles.hashtag}>#melotribe #vibing #ar #couplesgoal</Text>
                </View>
              </View>
            </View>

            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.userInfo}>
                  <Image 
                    source={{ uri: 'https://i.pravatar.cc/100?u=mark' }} 
                    style={styles.avatar} 
                  />
                  <View>
                    <Text style={styles.userName}>mark_visuals</Text>
                    <View style={styles.musicTag}>
                      <MusicIcon size={12} color="#D94600" />
                      <Text style={styles.musicText}>Urban Jungle <Text style={{fontWeight: '400'}}>by PhonkLord</Text></Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.followText}>Follow</Text>
                </TouchableOpacity>
              </View>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800' }} 
                style={styles.postImage} 
              />
              <PostActions />
              <View style={styles.postFooter}>
                <Text style={styles.caption}>City lights and neon nights. 🌃</Text>
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.userInfo}>
                  <Image 
                    source={{ uri: 'https://i.pravatar.cc/100?u=jessica' }} 
                    style={styles.avatar} 
                  />
                  <View>
                    <Text style={styles.userName}>jessica_moore</Text>
                    <View style={styles.musicTag}>
                      <MusicIcon size={12} color="#D94600" />
                      <Text style={styles.musicText}>You make me feel <Text style={{fontWeight: '400'}}>by Luois Martin</Text></Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={styles.unfollowButton}>
                  <Text style={styles.unfollowText}>Unfollow</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.sharedPostContent}>
                <Text style={styles.sharedCaption}>
                  Listening to my favourite songs with my boyfriend who is in Washington DC <Text style={{color: '#D94600'}}>@martinleee</Text>
                </Text>
                
                <View style={styles.sharedVisualContainer}>
                  <View style={styles.sharedImagesLayer}>
                    <Image source={{ uri: 'https://i.pravatar.cc/150?u=girl' }} style={styles.sharedImage} />
                    <Image source={{ uri: 'https://i.pravatar.cc/150?u=boy' }} style={styles.sharedImage} />
                    <View style={styles.sharedCenterIcon}>
                      <Headphones size={20} color="#FFF" />
                    </View>
                  </View>
                </View>

                <PostActions />

                <View style={styles.hashtags}>
                  <Text style={styles.hashtag}>#melotribe #vibing #ar #couplesgoal #longdistance</Text>
                </View>
              </View>
            </View>

            <View style={styles.postDivider} />

            <View style={styles.postCard}>
              <View style={styles.postHeader}>
                <View style={styles.userInfo}>
                  <Image 
                    source={{ uri: 'https://i.pravatar.cc/100?u=alex' }} 
                    style={styles.avatar} 
                  />
                  <View>
                    <Text style={styles.userName}>alex_vibe</Text>
                    <View style={styles.musicTag}>
                      <MusicIcon size={12} color="#D94600" />
                      <Text style={styles.musicText}>Midnight Drive <Text style={{fontWeight: '400'}}>by Nightcore</Text></Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={styles.unfollowButton}>
                  <Text style={styles.unfollowText}>Unfollow</Text>
                </TouchableOpacity>
              </View>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=800' }} 
                style={styles.postImage} 
              />
              <PostActions />
              <View style={styles.postFooter}>
                <Text style={styles.caption}>The weekend energy is here! 🕺</Text>
              </View>
            </View>
          </>
        )}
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
    paddingVertical: 10,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  iconButton: {
    padding: 8,
  },
  filters: {
    paddingVertical: 10,
  },
  filterScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterPill: {
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
  },
  activePill: {
    backgroundColor: '#FFF0E6',
    borderColor: '#FFF0E6',
  },
  inactivePill: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAEAEA',
  },
  activePillText: {
    color: '#D94600',
    fontWeight: '700',
    fontSize: 15,
  },
  inactivePillText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 15,
  },
  content: {
    flex: 1,
  },
  postCard: {
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
  },
  userName: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1A1A1A',
  },
  musicTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  musicText: {
    fontSize: 13,
    color: '#000',
    fontWeight: '600',
  },
  followButton: {
    backgroundColor: '#D94600',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 8,
  },
  followText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  unfollowButton: {
    backgroundColor: '#FFF0E6',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 8,
  },
  unfollowText: {
    color: '#D94600',
    fontWeight: '700',
    fontSize: 14,
  },
  postImage: {
    width: width - 40,
    aspectRatio: 1.1,
    backgroundColor: '#F7F7F7',
    borderRadius: 15,
    marginTop: 10,
    marginHorizontal: 20,
  },
  postActionsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionCount: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  postFooter: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  caption: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666',
  },
  hashtags: {
    marginTop: 8,
  },
  hashtag: {
    color: '#D94600',
    fontSize: 14,
    fontWeight: '600',
  },
  sharedPostContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sharedCaption: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666',
    marginBottom: 20,
  },
  sharedVisualContainer: {
    alignItems: 'center',
    marginVertical: 10,
  },
  sharedImagesLayer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    height: 80,
  },
  sharedImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginHorizontal: 5,
    backgroundColor: '#F5F5F5',
  },
  sharedCenterIcon: {
    position: 'absolute',
    left: '50%',
    marginLeft: -20,
    backgroundColor: '#D94600',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
  },
  postDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 15,
  },
});

export default FeedScreen;
