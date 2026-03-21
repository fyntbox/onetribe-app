import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      
      <View style={styles.gridSection}>
        <View style={styles.leftColumn}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?w=800' }} 
            style={[styles.gridImage, { height: height * 0.15 }]} 
          />
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800' }} 
            style={[styles.gridImage, { height: height * 0.35 }]} 
          />
        </View>
        <View style={styles.rightColumn}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800' }} 
            style={[styles.gridImage, { height: height * 0.32 }]} 
          />
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800' }} 
            style={[styles.gridImage, { height: height * 0.28 }]} 
          />
        </View>
      </View>

      <View style={styles.textSection}>
        <Text style={styles.headline}>
          Live the Moment Together, <Text style={styles.orangeText}>Always</Text>!
        </Text>
        <Text style={styles.subtext}>
          Connect in an instant. Chat, sync music, and share photos or videos effortlessly.
        </Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity 
          style={styles.startButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Lets Get Started</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gridSection: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    gap: 15,
    height: height * 0.6,
    marginTop: 20,
  },
  leftColumn: {
    flex: 1,
    gap: 15,
  },
  rightColumn: {
    flex: 1,
    gap: 15,
    paddingTop: 40,
  },
  gridImage: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  textSection: {
    paddingHorizontal: 30,
    marginTop: 30,
    alignItems: 'center',
  },
  headline: {
    fontSize: 26,
    fontWeight: '800',
    color: '#333',
    textAlign: 'center',
    lineHeight: 34,
  },
  orangeText: {
    color: '#D94600',
  },
  subtext: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginTop: 15,
    lineHeight: 22,
    paddingHorizontal: 10,
    fontWeight: '500',
  },
  buttonSection: {
    paddingHorizontal: 25,
    marginTop: 'auto',
    marginBottom: 30,
  },
  startButton: {
    backgroundColor: '#D94600',
    height: 60,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D94600',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
});

export default OnboardingScreen;
