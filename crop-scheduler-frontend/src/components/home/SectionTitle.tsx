import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/colors';
import { PressScale } from './PressScale';

type SectionTitleProps = {
  title: string;
  action?: string;
  onActionPress?: () => void;
};

export const SectionTitle = memo(function SectionTitle({
  title,
  action,
  onActionPress,
}: SectionTitleProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <PressScale
          accessibilityRole="button"
          accessibilityLabel={action}
          onPress={onActionPress}
          style={styles.sectionAction}>
          <Text style={styles.sectionActionText}>{action}</Text>
          <MaterialCommunityIcons name="chevron-right" size={18} color={colors.primary} />
        </PressScale>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    marginTop: 24,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 0,
  },
  sectionAction: {
    alignItems: 'center',
    borderRadius: 16,
    flexDirection: 'row',
    minHeight: 40,
    overflow: 'hidden',
    paddingLeft: 12,
    paddingRight: 8,
  },
  sectionActionText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0,
  },
});
