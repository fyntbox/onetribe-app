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
import { ChevronLeft, Camera, Send, Phone, Video, Radio } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import MusicPill from '@/components/MusicPill';

const DirectMessageScreen = () => {
  const messages = [
    { id: '1', sender: 'other', text: "Oh, you mean the one where everyone's stuck in a time loop? 😂 Not yet, just started it!", time: '02:27 pm' },
    { id: '2', sender: 'me', text: "Hey! Did you finish watching that new show I told you about?", time: '02:30 pm' },
    { id: '3', sender: 'me', text: "OMG! It gets so much better after episode 3! You'll lose your mind, trust me. 😂", time: '02:31 pm' },
    { id: '4', sender: 'other', text: "If it's anything like your last recommendation, I'll be up until 3 am again!", time: '02:34 pm' },
    { id: '5', sender: 'me', text: "You know I have great taste! 😎 Also, any plans for tonight?", time: '02:37 pm' },
    { id: '6', sender: 'other', text: "Nope, just chillin'. You?", time: '02:39 pm' },
    { id: '7', sender: 'me', text: "Same here. Wanna grab some pizza later?", time: '02:42 pm' },
    { id: '8', sender: 'other', text: "How about 7? I'll pick you up.", time: '02:45 pm' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={28} color="#000" />
          </TouchableOpacity>
          <View style={styles.headerUserInfo}>
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100?u=joshua' }} 
              style={styles.headerAvatar} 
            />
            <Text style={styles.headerName}>joshua_l</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}><Phone size={24} color="#000" /></TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}><Video size={26} color="#000" /></TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}><Radio size={24} color="#D94600" /></TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.messageList} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View key={msg.id} style={[styles.msgWrapper, msg.sender === 'me' ? styles.msgMe : styles.msgOther]}>
            <View style={[styles.bubble, msg.sender === 'other' ? styles.bubbleOther : styles.bubbleMe]}>
              <Text style={styles.bubbleText}>{msg.text}</Text>
            </View>
            <View style={styles.msgMeta}>
              {msg.sender === 'me' && <Text style={styles.checkmarks}>✓✓</Text>}
              <Text style={styles.timeText}>{msg.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.cameraBtn}>
            <Camera size={26} color="#FFF" />
          </TouchableOpacity>
          <View style={styles.inputContainer}>
            <TextInput 
              style={styles.input} 
              placeholder="Message..." 
              placeholderTextColor="#999"
            />
          </View>
          <TouchableOpacity style={styles.sendBtn}>
            <Send size={26} color="#D94600" />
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
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 12,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  headerIcon: {
    padding: 2,
  },
  messageList: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  msgWrapper: {
    marginBottom: 20,
    maxWidth: '85%',
  },
  msgMe: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  msgOther: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    padding: 15,
    borderRadius: 15,
  },
  bubbleOther: {
    backgroundColor: '#FFF0E6',
    borderBottomLeftRadius: 4,
  },
  bubbleMe: {
    backgroundColor: '#F5F5F5',
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 20,
    color: '#1A1A1A',
  },
  msgMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
    marginHorizontal: 5,
  },
  checkmarks: {
    color: '#D94600',
    fontSize: 12,
    fontWeight: '900',
  },
  timeText: {
    fontSize: 12,
    color: '#999',
    fontWeight: '500',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
  },
  cameraBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF8B5B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flex: 1,
    marginHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
  },
  input: {
    height: 48,
    fontSize: 16,
    color: '#000',
  },
  sendBtn: {
    padding: 5,
  },
});

export default DirectMessageScreen;
