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
  Platform,
} from 'react-native';
import { Search, MoreVertical, ChevronRight } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import MusicPill from '@/components/MusicPill';

const MusicScreen = () => {
  const recentPlaylists = [
    { id: '1', title: 'Love and romantic songs', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=400' },
    { id: '2', title: 'Fast beats tamil songs', image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400' },
    { id: '3', title: 'Phonks', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400' },
    { id: '4', title: 'Anirudh Ravichandran', image: 'https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=400' },
    { id: '5', title: 'GV Prakash', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400' },
    { id: '6', title: 'Brazilian phonk beats', image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=400' },
  ];

  const frequentList = [
    { id: '1', title: 'Kadhali enadral', artist: 'Yuvan Shankar Raja', image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=100' },
    { id: '2', title: 'Mandram vandha thenral', artist: 'SP Balasubramayam', image: 'https://images.unsplash.com/photo-1514525253361-bee8d4c944f2?q=80&w=100' },
    { id: '3', title: 'Enavalae adi enavalae', artist: 'AR Rahman', image: 'https://images.unsplash.com/photo-1453090927415-5f45085b65c0?q=80&w=100' },
  ];

  const artists = [
    { id: '1', name: 'Yuvan', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300' },
    { id: '2', name: 'Rahman', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300' },
    { id: '3', name: 'Anirudh', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Music</Text>
        <TouchableOpacity style={styles.createBtn}>
          <Text style={styles.createBtnText}>Create playlist</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#999" />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search your people" 
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.filterTabs}>
          <TouchableOpacity style={[styles.filterTab, styles.activeFilter]}>
            <Text style={[styles.filterText, styles.activeFilterText]}>Music</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterTab}>
            <Text style={styles.filterText}>Podcast</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterTab}>
            <Text style={styles.filterText}>Favorites</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recents</Text>
          <View style={styles.grid}>
            {recentPlaylists.map(item => (
              <TouchableOpacity key={item.id} style={styles.card} onPress={() => router.push('/music-player')}>
                <Image source={{ uri: item.image }} style={styles.cardImage} />
                <View style={styles.cardOverlay}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently list</Text>
          {frequentList.map(item => (
            <TouchableOpacity key={item.id} style={styles.listItem} onPress={() => router.push('/music-player')}>
              <Image source={{ uri: item.image }} style={styles.listImage} />
              <View style={styles.listContent}>
                <Text style={styles.listTitle}>{item.title}</Text>
                <Text style={styles.listArtist}>{item.artist}</Text>
              </View>
              <TouchableOpacity>
                <MoreVertical size={20} color="#999" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Artist Collections</Text>
            <ChevronRight size={20} color="#666" />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.artistScroll}>
            {artists.map(item => (
              <View key={item.id} style={styles.artistCard}>
                <Image source={{ uri: item.image }} style={styles.artistImage} />
              </View>
            ))}
            <View style={styles.artistCard} />
          </ScrollView>
        </View>
        <View style={{ height: 100 }} />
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
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#000',
  },
  createBtn: {
    backgroundColor: '#FFF0E6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  createBtnText: {
    color: '#D94600',
    fontWeight: '700',
    fontSize: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingHorizontal: 15,
    borderRadius: 15,
    height: 52,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#000',
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 25,
  },
  filterTab: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  activeFilter: {
    backgroundColor: '#FFF0E6',
    borderColor: '#FFF0E6',
  },
  filterText: {
    fontWeight: '600',
    color: '#666',
    fontSize: 15,
  },
  activeFilterText: {
    color: '#D94600',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 15,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '31%',
    aspectRatio: 0.9,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 5,
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
    padding: 8,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  listImage: {
    width: 64,
    height: 64,
    borderRadius: 10,
  },
  listContent: {
    flex: 1,
    marginLeft: 15,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  listArtist: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  artistScroll: {
    gap: 15,
  },
  artistCard: {
    width: 160,
    height: 100,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  artistImage: {
    width: '100%',
    height: '100%',
  },
});

export default MusicScreen;
