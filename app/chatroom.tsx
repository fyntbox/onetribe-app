import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ChevronLeft, Camera, Send, SkipBack, Play, SkipForward } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import MusicPill from '@/components/MusicPill';

const ChatroomScreen = () => {
  const messages = [
    { id: '1', sender: 'other', text: "Hey everyone! Check out this new track! 🎧", time: '10:00 am', avatar: 'https://i.pravatar.cc/100?u=1' },
    { id: '2', sender: 'other', text: "It's fire! 🔥", time: '10:01 am', avatar: 'https://i.pravatar.cc/100?u=2' },
    { id: '3', sender: 'me', text: "Adding it to the queue now!", time: '10:05 am', avatar: 'https://i.pravatar.cc/100?u=me' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Beat Bunch</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.musicPillContainer}>
        <View style={styles.musicPill}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1514525253361-bee8d4c944f2?w=100&h=100&fit=crop' }} 
            style={styles.pillImage} 
          />
          <View style={styles.pillContent}>
            <Text style={styles.pillTitle}>Neon Dreams</Text>
            <Text style={styles.pillSubtitle}>Live Group Listening</Text>
            <View style={styles.progressBackground}>
              <View style={styles.progressForeground} />
            </View>
          </View>
          <View style={styles.pillControls}>
            <TouchableOpacity><SkipBack size={18} color="#000" fill="#000" /></TouchableOpacity>
            <TouchableOpacity style={styles.playButton}><Play size={22} color="#FFF" fill="#FFF" /></TouchableOpacity>
            <TouchableOpacity><SkipForward size={18} color="#000" fill="#000" /></TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.messageList} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.msgContainer, msg.sender === 'me' ? styles.msgMe : styles.msgOther]}>
            {msg.sender === 'other' && <Image source={{ uri: msg.avatar }} style={styles.avatar} />}
            <View style={styles.bubbleContainer}>
              <View style={[styles.bubble, msg.sender === 'me' ? styles.bubbleMe : styles.bubbleOther]}>
                <Text style={styles.bubbleText}>{msg.text}</Text>
              </View>
              <View style={[styles.metaInfo, msg.sender === 'me' && { alignSelf: 'flex-end' }]}>
                {msg.sender === 'me' && (
                  <Text style={styles.checkmarks}>✓✓</Text>
                )}
                <Text style={styles.timeText}>{msg.time}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.cameraBtn}>
            <Camera size={24} color="#FFF" />
          </TouchableOpacity>
          <TextInput 
            style={styles.input} 
            placeholder="Message to group..." 
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.sendBtn}>
            <Send size={24} color="#D94600" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  musicPillContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  musicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 230, 220, 0.4)',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  pillImage: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
  pillContent: {
    flex: 1,
    marginLeft: 12,
  },
  pillTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  pillSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  progressBackground: {
    height: 2,
    backgroundColor: '#EAEAEA',
    borderRadius: 1,
    marginTop: 6,
    width: '90%',
  },
  progressForeground: {
    height: 2,
    backgroundColor: '#D94600',
    borderRadius: 1,
    width: '40%',
  },
  pillControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D94600',
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageList: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  msgContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    alignItems: 'flex-end',
    gap: 10,
  },
  msgMe: {
    justifyContent: 'flex-end',
  },
  msgOther: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F0F0F0',
  },
  bubbleContainer: {
    maxWidth: '75%',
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
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 5,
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
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingBottom: Platform.OS === 'ios' ? 20 : 10,
  },
  cameraBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF8B5B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#F7F7F7',
    borderRadius: 24,
    paddingHorizontal: 15,
    marginHorizontal: 12,
    fontSize: 15,
  },
  sendBtn: {
    padding: 5,
  },
});

export default ChatroomScreen;
