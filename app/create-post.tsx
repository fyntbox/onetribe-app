import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Image,
  Platform,
} from 'react-native';
import { ChevronLeft, Image as ImageIcon, Camera, FileText, Paperclip, Gift } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const CreatePostScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft size={28} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.postBtn}>
          <Text style={styles.postBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Write / Image / Stories</Text>
        
        <View style={styles.toolbar}>
          <TouchableOpacity style={styles.toolIcon}>
            <ImageIcon size={28} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolIcon}>
            <Camera size={28} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolIcon}>
            <View style={styles.gifBadge}>
              <Text style={styles.gifText}>GIF</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolIcon}>
            <Paperclip size={28} color="#666" />
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Share anything & everything with us!"
          placeholderTextColor="#BBB"
          multiline
          autoFocus
        />
      </View>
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
  postBtn: {
    backgroundColor: '#D94600',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 10,
  },
  postBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#444',
    marginBottom: 20,
  },
  toolbar: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 25,
    alignItems: 'center',
  },
  toolIcon: {
    padding: 2,
  },
  gifBadge: {
    borderWidth: 2,
    borderColor: '#666',
    borderRadius: 6,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  gifText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#666',
  },
  input: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
    textAlignVertical: 'top',
    height: 300,
  },
});

export default CreatePostScreen;
