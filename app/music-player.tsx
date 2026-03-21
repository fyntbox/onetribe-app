import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
  Platform,
  TextInput,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { 
  ChevronLeft, 
  MoreVertical, 
  PlusCircle, 
  Repeat, 
  SkipBack, 
  Play, 
  SkipForward, 
  Timer, 
  Share2, 
  Monitor,
  Camera,
  Send,
  Headphones,
} from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

const MusicPlayerScreen = () => {
  const { tab } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState(tab === 'chat' ? 'Chat Room' : 'Music');

  useEffect(() => {
    if (tab === 'chat') {
      setActiveTab('Chat Room');
    }
  }, [tab]);

  // Integrated "Beat Bunch" Chat Data
  const messages = [
    { id: '1', sender: 'other', text: "Welcome to Beat Bunch! New track just dropped! 🎧", time: '10:00 am', user: 'viji_deva', avatar: 'https://i.pravatar.cc/100?u=1' },
    { id: '2', sender: 'other', text: "It's fire! 🔥 Anyone up for a live session later?", time: '10:01 am', user: 'joshua_l', avatar: 'https://i.pravatar.cc/100?u=joshua' },
    { id: '3', sender: 'me', text: "Count me in! The bass on this is mental.", time: '10:05 am' },
    { id: '4', sender: 'other', text: "Check out the drop at 1:08! ❤️", time: '10:08 am', user: 'kieron_d', avatar: 'https://i.pravatar.cc/100?u=3' },
    { id: '5', sender: 'other', text: "Sending invite for watch party!", time: '10:10 am', user: 'beat_master', avatar: 'https://i.pravatar.cc/100?u=4' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#000" />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerSubtitle}>Playing from Playlist</Text>
          <Text style={styles.headerTitle}>Beat Bunch</Text>
        </View>
        <TouchableOpacity>
          <MoreVertical size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Music' ? styles.activeTab : styles.tabInactive]}
          onPress={() => setActiveTab('Music')}
        >
          <Text style={[styles.tabText, activeTab === 'Music' ? styles.activeTabText : styles.tabTextInactive]}>Music</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'Chat Room' ? styles.activeTab : styles.tabInactive]}
          onPress={() => setActiveTab('Chat Room')}
        >
          <Text style={[styles.tabText, activeTab === 'Chat Room' ? styles.activeTabText : styles.tabTextInactive]}>Chat Room</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'Music' ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
          <View style={styles.mainContent}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?q=80&w=800' }} 
              style={styles.albumArt} 
            />

            <View style={styles.listeningPill}>
              <View style={styles.friendAvatars}>
                {[1, 2, 3].map(i => (
                  <Image 
                    key={i} 
                    source={{ uri: `https://i.pravatar.cc/100?u=friend${i}` }} 
                    style={[styles.friendAvatar, { marginLeft: i > 1 ? -10 : 0 }]} 
                  />
                ))}
                <View style={styles.moreFriendsBadge}>
                  <Text style={styles.moreFriendsText}>+2</Text>
                </View>
              </View>
              <Text style={styles.friendText}>Listening with 4 friends</Text>
              <TouchableOpacity style={styles.inviteButton}>
                <Text style={styles.inviteButtonText}>Send Invite</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.songInfo}>
              <View>
                <Text style={styles.songName}>STAY HIGH</Text>
                <View style={styles.artistContainer}>
                  <View style={styles.explicitBadge}>
                    <Text style={styles.explicitText}>E</Text>
                  </View>
                  <Text style={styles.artistName}>BeatBunch Original Mix</Text>
                </View>
              </View>
              <TouchableOpacity>
                <PlusCircle size={28} color="#999" />
              </TouchableOpacity>
            </View>

            <View style={styles.progressContainer}>
              <Slider
                style={{ width: '100%', height: 40 }}
                minimumValue={0}
                maximumValue={1}
                value={0.65}
                minimumTrackTintColor="#D94600"
                maximumTrackTintColor="#CFCFCF"
                thumbTintColor="#D94600"
              />
              <View style={styles.timeLabels}>
                <Text style={styles.timeLabel}>1:08</Text>
                <Text style={styles.timeLabel}>1:57</Text>
              </View>
            </View>

            <View style={styles.controls}>
              <TouchableOpacity><Repeat size={26} color="#999" /></TouchableOpacity>
              <TouchableOpacity><SkipBack size={36} color="#D94600" fill="#D94600" /></TouchableOpacity>
              <TouchableOpacity style={styles.playButtonCircle}>
                <Play size={36} color="#FFF" fill="#FFF" />
              </TouchableOpacity>
              <TouchableOpacity><SkipForward size={36} color="#D94600" fill="#D94600" /></TouchableOpacity>
              <TouchableOpacity><Timer size={26} color="#999" /></TouchableOpacity>
            </View>

            <View style={styles.footerControls}>
              <TouchableOpacity><Monitor size={26} color="#999" /></TouchableOpacity>
              <View style={{ flex: 1 }} />
              <TouchableOpacity><Share2 size={26} color="#999" /></TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.messageList} showsVerticalScrollIndicator={false}>
            {/* Added Mini Control Pill to the chatroom for better UX */}
            <View style={styles.miniPlayerPill}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1621112904887-419379ce6824?q=80&w=100' }} style={styles.miniPillArt} />
                <View style={styles.miniPillInfo}>
                    <Text style={styles.miniPillSong}>STAY HIGH</Text>
                    <Text style={styles.miniPillArtist}>BeatBunch</Text>
                </View>
                <View style={styles.miniPillControls}>
                    <TouchableOpacity><SkipBack size={20} color="#D94600" fill="#D94600" /></TouchableOpacity>
                    <TouchableOpacity style={styles.miniPlayBtn}><Play size={18} color="#FFF" fill="#FFF" /></TouchableOpacity>
                    <TouchableOpacity><SkipForward size={20} color="#D94600" fill="#D94600" /></TouchableOpacity>
                </View>
            </View>

            {messages.map((msg) => (
              <View key={msg.id} style={styles.msgContainer}>
                {msg.sender === 'other' && (
                  <Image source={{ uri: msg.avatar }} style={styles.chatAvatar} />
                )}
                <View style={[styles.msgWrapper, msg.sender === 'me' ? styles.msgMe : styles.msgOther]}>
                  {msg.sender === 'other' && <Text style={styles.msgUser}>{msg.user}</Text>}
                  <View style={[styles.bubble, msg.sender === 'other' ? styles.bubbleOther : styles.bubbleMe]}>
                    <Text style={styles.bubbleText}>{msg.text}</Text>
                  </View>
                  <View style={styles.msgMeta}>
                    {msg.sender === 'me' && <Text style={styles.checkmarks}>✓✓</Text>}
                    <Text style={styles.timeText}>{msg.time}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.chatInputBar}>
            <TouchableOpacity style={styles.cameraBtn}>
              <Camera size={26} color="#FFF" />
            </TouchableOpacity>
            <View style={styles.inputContainer}>
              <TextInput 
                style={styles.input} 
                placeholder="Message to Beat Bunch..." 
                placeholderTextColor="#999"
              />
            </View>
            <TouchableOpacity style={styles.sendBtn}>
              <Send size={26} color="#D94600" />
            </TouchableOpacity>
          </View>
        </View>
      )}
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
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginVertical: 15,
  },
  tab: {
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  activeTab: {
    backgroundColor: '#FFF0E6',
    borderColor: '#FFF0E6',
  },
  tabInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#EAEAEA',
  },
  tabText: {
    fontWeight: '700',
    fontSize: 14,
  },
  activeTabText: {
    color: '#D94600',
  },
  tabTextInactive: {
    color: '#666',
  },
  mainContent: {
    paddingHorizontal: 20,
  },
  albumArt: {
    width: '100%',
    aspectRatio: 1.1,
    borderRadius: 15,
    marginTop: 10,
  },
  listeningPill: {
    backgroundColor: '#FFF0E6',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 15,
    marginTop: 20,
  },
  friendAvatars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  friendAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: '#FFF0E6',
  },
  moreFriendsBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#D94600',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -10,
    borderWidth: 2,
    borderColor: '#FFF0E6',
  },
  moreFriendsText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
  },
  friendText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    marginLeft: 10,
    fontWeight: '500',
  },
  inviteButton: {
    backgroundColor: '#D94600',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  inviteButtonText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 13,
  },
  songInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 25,
  },
  songName: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: '#1A1A1A',
  },
  artistContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  explicitBadge: {
    backgroundColor: '#F0F0F0',
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginRight: 8,
  },
  explicitText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#999',
  },
  artistName: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  progressContainer: {
    marginTop: 25,
  },
  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -5,
  },
  timeLabel: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal: 5,
  },
  playButtonCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#D94600',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D94600',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 8,
  },
  footerControls: {
    flexDirection: 'row',
    marginBottom: Platform.OS === 'ios' ? 40 : 20,
    paddingHorizontal: 5,
    marginTop: 30,
  },
  messageList: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  miniPlayerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0E6',
    padding: 10,
    borderRadius: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  miniPillArt: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  miniPillInfo: {
    flex: 1,
    marginLeft: 12,
  },
  miniPillSong: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  miniPillArtist: {
    fontSize: 12,
    color: '#666',
  },
  miniPillControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginRight: 5,
  },
  miniPlayBtn: {
    backgroundColor: '#D94600',
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  msgContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  chatAvatar: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 10,
    backgroundColor: '#F5F5F5',
  },
  msgWrapper: {
    maxWidth: '80%',
  },
  msgMe: {
    flex: 1,
    alignItems: 'flex-end',
  },
  msgOther: {
    flex: 1,
    alignItems: 'flex-start',
  },
  msgUser: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D94600',
    marginBottom: 4,
    marginLeft: 4,
  },
  bubble: {
    padding: 12,
    borderRadius: 15,
  },
  bubbleOther: {
    backgroundColor: '#F5F5F5',
    borderBottomLeftRadius: 2,
  },
  bubbleMe: {
    backgroundColor: '#FFF0E6',
    borderBottomRightRadius: 2,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  msgMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
    marginHorizontal: 5,
  },
  checkmarks: {
    color: '#D94600',
    fontSize: 12,
    fontWeight: '700',
  },
  timeText: {
    fontSize: 11,
    color: '#999',
  },
  chatInputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
  },
  cameraBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF8B5B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  input: {
    height: 44,
    fontSize: 15,
    color: '#000',
  },
  sendBtn: {
    padding: 5,
  },
});

export default MusicPlayerScreen;
