import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { ChevronLeft, ChevronRight, Headphones } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import MusicPill from '@/components/MusicPill';

const NotificationsScreen = () => {
  const followRequests = [
    'https://i.pravatar.cc/100?u=1',
    'https://i.pravatar.cc/100?u=2',
    'https://i.pravatar.cc/100?u=3',
    'https://i.pravatar.cc/100?u=4',
    'https://i.pravatar.cc/100?u=5',
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#666" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Follow Request</Text>
          <TouchableOpacity style={styles.followRequestCard}>
            <View style={styles.followRequestInfo}>
              <Text style={styles.followRequestText}>
                <Text style={styles.boldText}>_robertjr, jessy_ka, +10 others</Text> requested
              </Text>
            </View>
            <View style={styles.avatarStack}>
              {followRequests.slice(0, 4).map((url, i) => (
                <Image 
                  key={i} 
                  source={{ uri: url }} 
                  style={[styles.stackAvatar, { left: i * 20, zIndex: 10 - i }]} 
                />
              ))}
              <ChevronRight size={20} color="#999" style={styles.stackChevron} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent</Text>
          
          <View style={styles.notificationItem}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=john' }} style={styles.avatar} />
            <Text style={styles.notificationText}>
              <Text style={styles.boldText}>john_dove</Text> posted a story. <Text style={styles.timeText}>5m</Text>
            </Text>
          </View>

          <View style={styles.notificationItem}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=jessica' }} style={styles.avatar} />
            <Text style={styles.notificationText}>
              <Text style={styles.boldText}>Jessica_bell</Text> requested to follow you. <Text style={styles.timeText}>15m</Text>
            </Text>
          </View>

          <View style={styles.notificationItem}>
             <View style={styles.doubleAvatarContainer}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=adu' }} style={styles.doubleAvatar} />
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=riz' }} style={[styles.doubleAvatar, { marginLeft: -15 }]} />
                <View style={styles.miniIconOverlay}>
                    <Headphones size={10} color="#FFF" />
                </View>
             </View>
             <Text style={styles.notificationText}>
               <Text style={styles.boldText}>_adushe_ & riz_wa Shared:</Text> <Text style={styles.songText}>&lt;3 Listening song together from the movie "Moonu".</Text>
             </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Last Week</Text>
          
          <View style={styles.notificationItem}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=john' }} style={styles.avatar} />
            <Text style={styles.notificationText}>
              <Text style={styles.boldText}>john_dove</Text> posted a story.
            </Text>
          </View>

          <View style={styles.notificationItem}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=jessica' }} style={styles.avatar} />
            <Text style={styles.notificationText}>
              <Text style={styles.boldText}>Jessica_bell</Text> requested to follow you.
            </Text>
          </View>

          <View style={styles.notificationItem}>
             <View style={styles.doubleAvatarContainer}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=adu' }} style={styles.doubleAvatar} />
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=riz' }} style={[styles.doubleAvatar, { marginLeft: -15 }]} />
                <View style={styles.miniIconOverlay}>
                    <Headphones size={10} color="#FFF" />
                </View>
             </View>
             <Text style={styles.notificationText}>
               <Text style={styles.boldText}>_adushe_ & riz_wa Shared:</Text> <Text style={styles.songText}>&lt;3 Listening song together from the movie "Moonu".</Text>
             </Text>
          </View>

          <View style={styles.notificationItemWithAction}>
            <View style={styles.notifMain}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=smith' }} style={styles.avatar} />
                <Text style={styles.notificationText}>
                    <Text style={styles.boldText}>john_smith</Text> is on Melotribe now.
                </Text>
            </View>
            <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Follow Now</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.notificationItemWithAction}>
            <View style={styles.notifMain}>
                <Image source={{ uri: 'https://i.pravatar.cc/100?u=lilly' }} style={styles.avatar} />
                <Text style={styles.notificationText}>
                    <Text style={styles.boldText}>Lilly_smith</Text> is on Melotribe now.
                </Text>
            </View>
            <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Follow Now</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.notificationItem}>
            <Image source={{ uri: 'https://i.pravatar.cc/100?u=jason' }} style={styles.avatar} />
            <Text style={styles.notificationText}>
              <Text style={styles.boldText}>jason_mow and +20 others</Text> liked your story.
            </Text>
          </View>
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
    paddingHorizontal: 15,
    gap: 10,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 15,
    fontWeight: '500',
  },
  followRequestCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  followRequestInfo: {
    flex: 1,
    marginRight: 15,
  },
  followRequestText: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
  boldText: {
    fontWeight: '800',
    color: '#1A1A1A',
  },
  avatarStack: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 120,
    height: 60,
    position: 'relative',
  },
  stackAvatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
    position: 'absolute',
    borderWidth: 2,
    borderColor: '#FFF',
    backgroundColor: '#F5F5F5',
  },
  stackChevron: {
    position: 'absolute',
    right: 0,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    gap: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
  },
  notificationText: {
    flex: 1,
    fontSize: 15,
    color: '#666',
    lineHeight: 20,
  },
  timeText: {
    color: '#BBB',
    fontWeight: '800',
  },
  songText: {
    color: '#888',
  },
  doubleAvatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 85,
    position: 'relative',
  },
  doubleAvatar: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFF',
    backgroundColor: '#F5F5F5',
  },
  miniIconOverlay: {
    position: 'absolute',
    bottom: -2,
    left: 35,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D94600',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  notificationItemWithAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  notifMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  actionBtn: {
    backgroundColor: '#FFF0E6',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
  actionBtnText: {
    color: '#D94600',
    fontWeight: '800',
    fontSize: 13,
  },
});

export default NotificationsScreen;
