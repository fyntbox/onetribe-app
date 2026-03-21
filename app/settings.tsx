import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

const SettingsScreen = () => {
  const settingsOptions = [
    'Preferences',
    'Account',
    'Privacy Settings',
    'Data Controls',
    'Blocked Users',
    'Muted Users',
    'Community Guidelines',
    'Report a Problem / Report Abuse',
    'Content Moderation Info',
    'Appeals & Review Requests',
    'Terms of Service',
    'Privacy Policy',
    'Cookie Policy',
    'Data Protection (GDPR / India DPDP Act)',
    'Copyright Policy',
    'Help Center',
    'Contact Us',
    'FAQs',
  ];

  const handleLogout = () => {
    // Navigate back to the login screen
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ChevronLeft size={28} color="#666" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {settingsOptions.map((option, index) => (
          <TouchableOpacity key={index} style={styles.optionItem}>
            <Text style={styles.optionText}>{option}</Text>
            <ChevronRight size={20} color="#BBB" />
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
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
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  backBtn: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginLeft: 10,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  optionText: {
    fontSize: 16,
    color: '#444',
    fontWeight: '500',
  },
  logoutBtn: {
    marginTop: 30,
    marginHorizontal: 20,
    backgroundColor: '#FFF0E6',
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoutText: {
    color: '#D94600',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default SettingsScreen;
