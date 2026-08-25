import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function CategoryCard({ item, isSelected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.categoryCard, isSelected && styles.selectedCategoryCard]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View>
        <Text style={styles.categoryTitle}>{item.title}</Text>
        <Text style={styles.categoryTasks}>{item.tasks}</Text>
      </View>
      <Image source={item.image} style={styles.categoryImage} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  categoryCard: {
    width: 180,
    height: 192,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginRight: 16,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCategoryCard: {
    borderColor: '#F05225',
    borderWidth: 2,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  categoryTasks: {
    fontSize: 12,
    color: '#808080',
    marginTop: 4,
  },
  categoryImage: {
    width: 125,
    height: 110,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
});
