import React, { useState } from 'react';
import { StyleSheet, ScrollView, SafeAreaView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Modular Imports - Data & Components
import { categoriesData, initialTasksData } from './data/mockData';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CategoriesSection from './components/CategoriesSection';
import OngoingTasksSection from './components/OngoingTasksSection';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Filter tasks dynamically based on searchQuery and selectedCategory
  const filteredTasks = initialTasksData.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory
      ? task.category === selectedCategory
      : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <Header />

        {/* Search & Filter Bar Section */}
        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        {/* Categories Section (Horizontal Scroll) */}
        <CategoriesSection
          categories={categoriesData}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Ongoing Tasks Section (Vertical List) */}
        <OngoingTasksSection tasks={filteredTasks} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F0E8',
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#F7F0E8',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
});
