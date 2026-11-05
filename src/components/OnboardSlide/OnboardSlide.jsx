import React, { useState, useRef, useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { CommonActions } from '@react-navigation/native';

import Indicators from './Indicators';
import Slide from './Slide';
import Button from './Button';

import { SCREEN_NAME } from '../../constants';

import styles from './styles';
import { updateTourDone } from '../../dataAccess/User';
import { useUser } from '../../context/MoneyContext';

const OnboardSlide = ({ slides = [], onDone, navigation }) => {
  const { currentUser } = useUser();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const flatListRef = useRef();

  const goToSurvey = () => navigation.navigate(SCREEN_NAME.SURVEY, { fromTour: true });

  const goApp = async () => {
    await updateTourDone(currentUser.id);
    navigation.dispatch(
      CommonActions.reset({
        index: 1,
        routes: [{ name: SCREEN_NAME.HOME }, { name: SCREEN_NAME.WALLET_LEARNING_HOME }],
      }),
    );
  };

  const onViewableItemsChanged = useCallback((item) => {
    const index = item.viewableItems[0].index;
    setCurrentSlideIndex(index);
  }, []);

  const handleSkip = () => {
    flatListRef.current.scrollToEnd({ animated: true });
  };

  const handleNext = () => {
    if (currentSlideIndex >= slides.length - 1) return;
    flatListRef.current.scrollToIndex({ index: currentSlideIndex + 1 });
  };


  if (!slides || !slides.length) return null;

  return (
    <>
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          style={styles.slides}
          contentContainerStyle={styles.slidesContent}
          horizontal
          pagingEnabled
          data={slides}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View>
              <Slide item={item} />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
        />

        <View style={styles.actions}>
          {currentSlideIndex < slides.length - 1 ? (
            <Button testID="onboarding-continue-button" title="CONTINUAR" icon="long-arrow-alt-right" mode="contained" onPress={handleNext} />
          ) : (
            <Button testID="onboarding-start-button" title="EMPECEMOS" icon="long-arrow-alt-right" mode="contained" onPress={goApp} />
          )}
          <View style={styles.gap} />
          {currentSlideIndex < slides.length - 1 ? (
            <Button testID="onboarding-skip-button" title="SALTAR" mode="outlined" onPress={handleSkip} />
          ) : (
            <Button testID="onboarding-go-to-survey-button" title="IR A ENCUESTA" mode="outlined" onPress={goToSurvey} />
          )}
        </View>
      </View>

      <View style={styles.indicatorContainer}>
        <Indicators currentSlideIndex={currentSlideIndex} countIndicator={slides.length} />
      </View>
    </>
  );
};

export default OnboardSlide;
