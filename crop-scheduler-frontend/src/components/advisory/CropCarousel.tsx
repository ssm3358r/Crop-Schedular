import { useCallback, useState } from 'react';
import { FlatList, useWindowDimensions, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';

import { CarouselCropCard, type CarouselCropItem } from '@/components/advisory/CarouselCropCard';
import { PaginationDots } from '@/components/advisory/PaginationDots';

const HORIZONTAL_MARGIN = 16;
const CARD_WIDTH_RATIO = 0.83;
const PEEK_RATIO = 0.15;
const CARD_HEIGHT = 455;

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList<CarouselCropItem>);

type CropCarouselProps = {
  crops: CarouselCropItem[];
  selectedCropId: string | null;
  onSelectCrop: (cropId: string) => void;
};

export function CropCarousel({ crops, selectedCropId, onSelectCrop }: CropCarouselProps) {
  const { width: screenWidth } = useWindowDimensions();
  const cardWidth = screenWidth * CARD_WIDTH_RATIO;
  const peekWidth = cardWidth * PEEK_RATIO;
  const cardGap = Math.max(8, screenWidth - HORIZONTAL_MARGIN - cardWidth - peekWidth);
  const snapInterval = cardWidth + cardGap;

  const scrollX = useSharedValue(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const index = Math.round(event.nativeEvent.contentOffset.x / snapInterval);
      setActiveIndex(Math.max(0, Math.min(index, crops.length - 1)));
    },
    [crops.length, snapInterval],
  );

  const renderItem = useCallback(
    ({ item, index }: { item: CarouselCropItem; index: number }) => (
      <View style={{ width: snapInterval }}>
        <CarouselCropCard
          crop={item}
          index={index}
          cardWidth={cardWidth}
          cardHeight={CARD_HEIGHT}
          scrollX={scrollX}
          snapInterval={snapInterval}
          isSelected={selectedCropId === item.id}
          onSelect={() => onSelectCrop(item.id)}
        />
      </View>
    ),
    [cardWidth, onSelectCrop, scrollX, selectedCropId, snapInterval],
  );

  return (
    <View>
      <AnimatedFlatList
        data={crops}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        snapToAlignment="start"
        snapToInterval={snapInterval}
        decelerationRate="fast"
        bounces={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: snapInterval,
          offset: snapInterval * index,
          index,
        })}
        contentContainerStyle={{
          paddingLeft: HORIZONTAL_MARGIN,
          paddingRight: HORIZONTAL_MARGIN,
        }}
        style={{ overflow: 'visible' }}
      />
      <PaginationDots count={crops.length} activeIndex={activeIndex} />
    </View>
  );
}
