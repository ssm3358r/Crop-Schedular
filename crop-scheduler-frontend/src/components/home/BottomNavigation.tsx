import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';
import type { NavItem } from './types';

type BottomNavigationProps = {
  items: NavItem[];
};

export const BottomNavigation = memo(function BottomNavigation({ items }: BottomNavigationProps) {
  const openItem = (label: string) => {
    const routes = {
      Home: '/home',
      Advisory: '/select-crop',
      Videos: '/learning-center',
      Products: '/ProductListScreen',
      Profile: '/profile',
    } as const;

    const route = routes[label as keyof typeof routes];
    if (route) {
      router.push(route);
    }
  };

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => (
        <PressScale
          key={item.label}
          accessibilityRole="tab"
          accessibilityState={{ selected: Boolean(item.active) }}
          accessibilityLabel={item.label}
          onPress={() => openItem(item.label)}
          style={[styles.navItem, item.active && styles.navItemActive]}>
          {item.active ? <View style={styles.activeIndicator} /> : null}
          <MaterialCommunityIcons
            name={item.icon}
            size={22}
            color={item.active ? colors.primary : colors.inactive}
          />
          <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>{item.label}</Text>
        </PressScale>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  bottomNav: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 30,
    borderWidth: 1,
    bottom: 16,
    flexDirection: 'row',
    gap: 4,
    justifyContent: 'space-between',
    padding: 8,
    position: 'absolute',
    width: '91%',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 8,
  },
  navItem: {
    alignItems: 'center',
    borderRadius: 23,
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    minHeight: 58,
    overflow: 'hidden',
  },
  navItemActive: {
    backgroundColor: '#EEF7EF',
  },
  activeIndicator: {
    backgroundColor: colors.primary,
    borderRadius: 3,
    height: 5,
    position: 'absolute',
    top: 6,
    width: 22,
  },
  navLabel: {
    color: colors.inactive,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0,
  },
  navLabelActive: {
    color: colors.primary,
  },
});
