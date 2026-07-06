import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';

type HomeHeaderProps = {
  farmerName: string;
};

export const HomeHeader = memo(function HomeHeader({ farmerName }: HomeHeaderProps) {
  const currentDate = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        weekday: 'long',
      }).format(new Date()),
    []
  );

  return (
    <View style={styles.header}>
      <View style={styles.identity}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account-circle-outline" size={34} color={colors.primary} />
        </View>
        <View style={styles.headerCopy}>
          <Text style={styles.greeting}>Good Morning 👋</Text>
          <Text style={styles.farmerName}>{farmerName}</Text>
          <Text style={styles.date}>{currentDate}</Text>
        </View>
      </View>

      <View style={styles.headerActions}>
        <View style={styles.weatherBadge}>
          <MaterialCommunityIcons name="weather-partly-cloudy" size={18} color={colors.primary} />
          <Text style={styles.weatherText}>28°C</Text>
        </View>
        <PressScale accessibilityRole="button" accessibilityLabel="Notifications" style={styles.notificationButton}>
          <MaterialCommunityIcons name="bell-outline" size={22} color={colors.text} />
          <View style={styles.notificationDot} />
        </PressScale>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  identity: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    gap: 12,
    paddingRight: 8,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 22,
    borderWidth: 1,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  headerCopy: {
    flex: 1,
  },
  greeting: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
  },
  farmerName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0,
    lineHeight: 29,
    marginTop: 2,
  },
  date: {
    color: '#718176',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0,
    marginTop: 2,
  },
  headerActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  weatherBadge: {
    alignItems: 'center',
    backgroundColor: '#EAF6EB',
    borderColor: '#D7E9DA',
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    minHeight: 36,
    paddingHorizontal: 10,
  },
  weatherText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0,
  },
  notificationButton: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.line,
    borderRadius: 19,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    overflow: 'hidden',
    width: 44,
  },
  notificationDot: {
    backgroundColor: '#EF4444',
    borderColor: colors.card,
    borderRadius: 5,
    borderWidth: 2,
    height: 10,
    position: 'absolute',
    right: 11,
    top: 11,
    width: 10,
  },
});
