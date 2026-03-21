import { StatusBar } from "expo-status-bar";
import {
  ChevronRight,
  Eye,
  Heart,
  MoreVertical,
  Play,
  Search as SearchIcon,
} from "lucide-react-native";
import React, { useState } from "react";
import {
  Dimensions,
  Platform,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MusicPill from "@/components/MusicPill";

const { width } = Dimensions.get("window");

const SearchScreen = () => {
  const [activeTab, setActiveTab] = useState("For you");
  const tabs = [
    "For you",
    "Trending",
    "People",
    "News",
    "Sports",
    "Entertainment",
  ];
this 
  const forYouItems = [
    {
      id: "1",
      type: "video",
      count: "2.4M",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
    },
    {
      id: "2",
      type: "like",
      count: "842K",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400",
    },
    {
      id: "3",
      type: "view",
      count: "1.2M",
      image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=400",
    },
    {
      id: "4",
      type: "none",
      count: "",
      image: "https://images.unsplash.com/photo-1557683311-eac922347aa1?w=400",
    },
    {
      id: "5",
      type: "none",
      count: "",
      image:
        "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=400",
    },
  ];

  const trends = [
    {
      id: "1",
      rank: 1,
      category: "Business & finance",
      tag: "#5DaysBankingNow",
      count: "241k posts",
    },
    {
      id: "2",
      rank: 2,
      category: "Entertainment",
      tag: "#Mankatha",
      count: "6,231 posts",
    },
    {
      id: "3",
      rank: 3,
      category: "Business & finance",
      tag: "#5DaysWorkWeek",
      count: "6,987 posts",
    },
    {
      id: "4",
      rank: 4,
      category: "Politics",
      tag: "#Venezuela",
      count: "877k posts",
    },
    {
      id: "5",
      rank: 5,
      category: "only on X",
      tag: "#EmpowerWithEducation",
      count: "12.6k posts",
    },
    {
      id: "6",
      rank: 6,
      category: "Trending in india",
      tag: "#5DaysBankingNow",
      count: "2,417 posts",
    },
  ];

  const people = [
    {
      id: "1",
      username: "elara_noir",
      name: "Elara Vance",
      avatar: "https://i.pravatar.cc/150?u=1",
    },
    {
      id: "2",
      username: "kaizen_studio",
      name: "Marcus Chen",
      avatar: "https://i.pravatar.cc/150?u=2",
    },
    {
      id: "3",
      username: "void_aesthetics",
      name: "Sasha Gray",
      avatar: "https://i.pravatar.cc/150?u=3",
    },
    {
      id: "4",
      username: "stark_visuals",
      name: "Julian Stark",
      avatar: "https://i.pravatar.cc/150?u=4",
    },
    {
      id: "5",
      username: "neo_brutalist",
      name: "Architecture Collective",
      avatar: "https://i.pravatar.cc/150?u=5",
    },
    {
      id: "6",
      username: "elara_noir",
      name: "Elara Vance",
      avatar: "https://i.pravatar.cc/150?u=6",
    },
    {
      id: "7",
      username: "kaizen_studio",
      name: "Marcus Chen",
      avatar: "https://i.pravatar.cc/150?u=7",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.searchHeader}>
        <View style={styles.searchContainer}>
          <SearchIcon size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search your people"
            placeholderTextColor="#999"
          />
        </View>
      </View>

      <View style={styles.tabBarWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabBar}
        >
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabItem,
                activeTab === tab
                  ? styles.activeTabItem
                  : styles.inactiveTabItem,
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab
                    ? styles.activeTabText
                    : styles.inactiveTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {activeTab === "For you" && (
          <View style={styles.forYouGrid}>
            <TouchableOpacity style={styles.featuredPlayer}>
              <Image
                source={{ uri: forYouItems[0].image }}
                style={styles.featuredImage}
              />
              <View style={styles.featuredBadge}>
                <Text style={styles.featuredBadgeText}>FEATURED</Text>
              </View>
              <View style={styles.countOverlay}>
                <Play size={16} color="#FFF" fill="#FFF" />
                <Text style={styles.countText}>{forYouItems[0].count}</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.mosaicGrid}>
              <TouchableOpacity style={styles.mosaicItem}>
                <Image
                  source={{ uri: forYouItems[1].image }}
                  style={styles.mosaicImage}
                />
                <View style={styles.countOverlay}>
                  <Heart size={16} color="#FFF" />
                  <Text style={styles.countText}>{forYouItems[1].count}</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mosaicItem}>
                <Image
                  source={{ uri: forYouItems[2].image }}
                  style={styles.mosaicImage}
                />
                <View style={styles.countOverlay}>
                  <Eye size={16} color="#FFF" />
                  <Text style={styles.countText}>{forYouItems[2].count}</Text>
                </View>
              </TouchableOpacity>
            </View>

            <View style={styles.mosaicGrid}>
              <TouchableOpacity style={styles.mosaicItem}>
                <Image
                  source={{ uri: forYouItems[3].image }}
                  style={styles.mosaicImage}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.mosaicItem}>
                <Image
                  source={{ uri: forYouItems[4].image }}
                  style={styles.mosaicImage}
                />
              </TouchableOpacity>
            </View>
          </View>
        )}

        {activeTab === "Trending" && (
          <View style={styles.trendingContainer}>
            <View style={styles.trendingHeader}>
              <View>
                <Text style={styles.trendingSectionTitle}>Global Trending</Text>
                <Text style={styles.trendingSectionSub}>
                  The most popular posts
                </Text>
              </View>
              <ChevronRight size={24} color="#666" />
            </View>

            {trends.map((item) => (
              <View key={item.id} style={styles.trendItem}>
                <View style={styles.trendRow}>
                  <Text style={styles.trendMeta}>
                    {item.rank} · {item.category} · Trending
                  </Text>
                  <TouchableOpacity>
                    <MoreVertical size={20} color="#999" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.trendTag}>{item.tag}</Text>
                <Text style={styles.trendCount}>{item.count}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === "People" && (
          <View style={styles.peopleContainer}>
            {people.map((item) => (
              <View key={item.id} style={styles.personItem}>
                <Image
                  source={{ uri: item.avatar }}
                  style={styles.personAvatar}
                />
                <View style={styles.personInfo}>
                  <Text style={styles.personUsername}>{item.username}</Text>
                  <Text style={styles.personName}>{item.name}</Text>
                </View>
                <TouchableOpacity style={styles.followBtn}>
                  <Text style={styles.followBtnText}>Follow</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <MusicPill />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: Platform.OS === "android" ? 40 : 0,
  },
  searchHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 52,
    borderWidth: 1,
    borderColor: "#EAEAEA",
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: "#333",
  },
  tabBarWrapper: {
    paddingVertical: 10,
  },
  tabBar: {
    paddingHorizontal: 20,
    gap: 10,
  },
  tabItem: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  activeTabItem: {
    backgroundColor: "#FFF0E6",
    borderColor: "#FFF0E6",
  },
  inactiveTabItem: {
    backgroundColor: "#FFFFFF",
    borderColor: "#EAEAEA",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "700",
  },
  activeTabText: {
    color: "#D94600",
  },
  inactiveTabText: {
    color: "#666",
  },
  content: {
    flex: 1,
  },
  forYouGrid: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  featuredPlayer: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 15,
    overflow: "hidden",
    position: "relative",
    marginBottom: 12,
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredBadge: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  featuredBadgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  countOverlay: {
    position: "absolute",
    bottom: 15,
    left: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  countText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 14,
  },
  mosaicGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  mosaicItem: {
    width: (width - 52) / 2,
    aspectRatio: 1,
    borderRadius: 15,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#F5F5F5",
  },
  mosaicImage: {
    width: "100%",
    height: "100%",
  },
  trendingContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  trendingHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  trendingSectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  trendingSectionSub: {
    fontSize: 14,
    color: "#999",
    marginTop: 2,
  },
  trendItem: {
    paddingVertical: 15,
  },
  trendRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  trendMeta: {
    fontSize: 14,
    color: "#1A1A1A",
    fontWeight: "700",
  },
  trendTag: {
    fontSize: 16,
    fontWeight: "800",
    color: "#D94600",
    marginTop: 4,
  },
  trendCount: {
    fontSize: 13,
    color: "#999",
    marginTop: 4,
  },
  peopleContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  personItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  personAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F5F5F5",
  },
  personInfo: {
    flex: 1,
    marginLeft: 15,
  },
  personUsername: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1A1A1A",
  },
  personName: {
    fontSize: 14,
    color: "#999",
    marginTop: 2,
  },
  followBtn: {
    backgroundColor: "#FFF0E6",
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 8,
  },
  followBtnText: {
    color: "#D94600",
    fontWeight: "700",
    fontSize: 14,
  },
});

export default SearchScreen;
