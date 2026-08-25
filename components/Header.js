import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.headerTextContainer}>
        <Text style={styles.greetingTitle}>Hello , Devs</Text>
        <Text style={styles.greetingSubtitle}>14 tasks today</Text>
      </View>
      <TouchableOpacity style={styles.profileAvatarButton} activeOpacity={0.8}>
        <Image
          source={require('../assets/profile.png')}
          style={styles.profileAvatar}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTextContainer: {
    flex: 1,
  },
  greetingTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
    letterSpacing: -0.5,
  },
  greetingSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#000000',
    marginTop: 2,
  },
  profileAvatarButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  profileAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
  },
});
