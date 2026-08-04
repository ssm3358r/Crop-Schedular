import { router } from 'expo-router';

import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { useState } from 'react';

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';



import { CropCarousel } from '@/components/advisory/CropCarousel';

import type { CarouselCropItem } from '@/components/advisory/CarouselCropCard';



import { colors } from '@/constants/colors';

import type { HomeIconName } from '@/components/home/types';



const icons = {

  advisory: 'sprout',

  back: 'chevron-left',

  home: 'home-outline',

  play: 'play-circle-outline',

  product: 'shopping-outline',

  profile: 'account-outline',

  tip: 'lightbulb-on-outline',

} satisfies Record<string, HomeIconName>;



type CropId = 'cotton' | 'chilli';



const crops: (CarouselCropItem & { id: CropId })[] = [

  {

    id: 'chilli',

    title: 'Chilli',

    subtitle: 'Stage-wise crop advisory',

    durationLabel: '🌶️ 180 Days',

    image: require('@/assets/images/crops/chilli.png'),

    imageTint: '#E8F5E9',

  },

  {

    id: 'cotton',

    title: 'Cotton',

    subtitle: 'Stage-wise crop advisory',

    durationLabel: '160 Days',

    image: require('@/assets/images/crops/CottonCrop.png'),

    imageTint: '#E8F5E9',

  },

];



const navItems = [

  { label: 'Home', icon: icons.home, route: '/' },

  { label: 'Advisory', icon: icons.advisory, active: true },

  { label: 'Videos', icon: icons.play },

  { label: 'Products', icon: icons.product },

  { label: 'Profile', icon: icons.profile },

];



function AppIcon({

  name,

  size = 22,

  color = colors.primary,

}: {

  name: HomeIconName;

  size?: number;

  color?: string;

}) {

  return <MaterialCommunityIcons name={name} size={size} color={color} />;

}



export default function SelectCropScreen() {

  const [selectedCropId, setSelectedCropId] = useState<CropId | null>(null);



  const handleSelectCrop = (cropId: string) => {

    setSelectedCropId(cropId as CropId);

    router.push({

      pathname: '/growth-stage',

      params: { crop: cropId },

    });

  };



  return (

    <SafeAreaView style={styles.safeArea}>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>

        <View style={styles.appBar}>

          <Pressable style={styles.backButton} onPress={() => router.back()}>

            <AppIcon name={icons.back} size={22} color={colors.text} />

          </Pressable>

          <View style={styles.titleBlock}>

            <Text style={styles.title}>Select Crop</Text>

            <Text style={styles.subtitle}>Choose a crop to view stage-wise recommendations.</Text>

          </View>

        </View>



        <View style={styles.carouselSection}>

          <CropCarousel

            crops={crops}

            selectedCropId={selectedCropId}

            onSelectCrop={handleSelectCrop}

          />

        </View>



        <View style={styles.tipCard}>

          <View style={styles.tipIcon}>

            <AppIcon name={icons.tip} size={20} color="#936C00" />

          </View>

          <View style={styles.tipCopy}>

            <Text style={styles.tipTitle}>Tip</Text>

            <Text style={styles.tipText}>

              Select the crop you are currently growing to receive stage-wise recommendations and FPS product suggestions.

            </Text>

          </View>

        </View>

      </ScrollView>



      <View style={styles.bottomNav}>

        {navItems.map((item) => (

          <Pressable

            key={item.label}

            style={[styles.navItem, item.active && styles.navItemActive]}

            onPress={() => {
              const routes = { Home: '/home', Advisory: '/select-crop', Videos: '/learning-center', Products: '/ProductListScreen', Profile: '/profile' } as const;
              router.push(routes[item.label as keyof typeof routes]);
            }}>

            <AppIcon name={item.icon} size={20} color={item.active ? '#FFFFFF' : colors.inactive} />

            <Text style={[styles.navLabel, item.active && styles.navLabelActive]}>{item.label}</Text>

          </Pressable>

        ))}

      </View>

    </SafeAreaView>

  );

}



const shadow = {

  shadowColor: '#0F2E1C',

  shadowOffset: { width: 0, height: 12 },

  shadowOpacity: 0.08,

  shadowRadius: 18,

  elevation: 5,

};



const styles: Record<string, any> = StyleSheet.create({

  safeArea: {

    flex: 1,

    backgroundColor: '#F7FAF5',

  },

  content: {

    paddingHorizontal: 20,

    paddingTop: 12,

    paddingBottom: 120,

  },

  appBar: {

    alignItems: 'flex-start',

    flexDirection: 'row',

    gap: 14,

    marginBottom: 24,

  },

  backButton: {

    alignItems: 'center',

    backgroundColor: colors.card,

    borderColor: colors.line,

    borderRadius: 18,

    borderWidth: 1,

    height: 48,

    justifyContent: 'center',

    width: 48,

    ...shadow,

  },

  titleBlock: {

    flex: 1,

    paddingTop: 2,

  },

  title: {

    color: colors.text,

    fontSize: 28,

    fontWeight: '900',

    letterSpacing: 0,

    lineHeight: 34,

  },

  subtitle: {

    color: colors.muted,

    fontSize: 15,

    fontWeight: '600',

    letterSpacing: 0,

    lineHeight: 21,

    marginTop: 5,

  },

  carouselSection: {

    marginHorizontal: -20,

    marginTop: 4,

  },

  tipCard: {

    alignItems: 'flex-start',

    backgroundColor: '#FFF9E7',

    borderColor: '#FFE5A3',

    borderRadius: 22,

    borderWidth: 1,

    flexDirection: 'row',

    gap: 12,

    marginTop: 28,

    padding: 16,

  },

  tipIcon: {

    alignItems: 'center',

    backgroundColor: '#FFE7A5',

    borderRadius: 16,

    height: 40,

    justifyContent: 'center',

    width: 40,

  },

  tipCopy: {

    flex: 1,

  },

  tipTitle: {

    color: colors.text,

    fontSize: 16,

    fontWeight: '900',

    letterSpacing: 0,

  },

  tipText: {

    color: '#725A18',

    fontSize: 14,

    fontWeight: '700',

    letterSpacing: 0,

    lineHeight: 20,

    marginTop: 4,

  },

  bottomNav: {

    alignItems: 'center',

    alignSelf: 'center',

    backgroundColor: colors.card,

    borderColor: colors.line,

    borderRadius: 28,

    borderWidth: 1,

    bottom: 16,

    flexDirection: 'row',

    gap: 4,

    justifyContent: 'space-between',

    padding: 8,

    position: 'absolute',

    width: '91%',

    ...shadow,

  },

  navItem: {

    alignItems: 'center',

    borderRadius: 22,

    flex: 1,

    gap: 4,

    justifyContent: 'center',

    minHeight: 58,

  },

  navItemActive: {

    backgroundColor: colors.primary,

  },

  navLabel: {

    color: colors.inactive,

    fontSize: 11,

    fontWeight: '800',

    letterSpacing: 0,

  },

  navLabelActive: {

    color: '#FFFFFF',

  },

});

