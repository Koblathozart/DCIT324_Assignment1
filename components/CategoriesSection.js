import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import CategoryCard from './CategoryCard';

export default function CategoriesSection({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Categories</Text>
        {selectedCategory && (
          <TouchableOpacity onPress={() => onSelectCategory(null)}>
            <Text style={styles.clearFilterText}>Show All</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesScrollView}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((item) => {
          const isSelected = selectedCategory === item.title;
          return (
            <CategoryCard
              key={item.id}
              item={item}
              isSelected={isSelected}
              onPress={() => onSelectCategory(isSelected ? null : item.title)}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  clearFilterText: {
    fontSize: 14,
    color: '#F05225',
    fontWeight: '600',
  },
  categoriesScrollView: {
    marginBottom: 16,
    marginHorizontal: -20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
  },
});
