import React, {useRef, useState, useEffect, useContext} from 'react';
import { View, ActivityIndicator, useWindowDimensions } from 'react-native';
import { WebView } from 'react-native-webview';
import {SafeAreaView} from 'react-native-safe-area-context';
import { useIsFocused } from 'expo-router/react-navigation';

import Text from '../../../components/TextUppercase';
import SingleButton from '../../../components/SingleButton';

import { styles } from './styles';
import { labels, colors, SCREEN_NAME } from '../../../constants';
import { updateSurveyDone, surveyDone } from '../../../dataAccess/User';
import {AddRemoveContext} from '../AddRemove/AddRemoveContext';

//TODO: Configurar para que se ejecute al iniciar app por primera vez.

const Survey = ({ navigation, route }) => {
  const {currentUser} = useContext(AddRemoveContext);

  const fromTour = !!route?.params?.fromTour;
  const firstTime = !!route?.params?.firstTime;
  const [done, setDone] = useState(false);
  const isFocused = useIsFocused();


  useEffect(()=> {
    const unsubscribe = navigation.addListener('blur', () => {
      if (fromTour) {
        navigation.popToTop();
        navigation.navigate(SCREEN_NAME.HOME);
      }
    });
    return () => {
      unsubscribe();
    };
  }, [navigation]);

  useEffect(() => {
    const init = async () => {
      const isDone = await surveyDone(currentUser.id);
      if (!isDone) {
        await updateSurveyDone(currentUser.id);
      }
    };
    init();
  }, [isFocused]);

  useEffect(() => {
    async function init() {

      if (firstTime && done) {
        await updateSurveyDone(currentUser.id);
        setTimeout(() => {
          navigation.popToTop();
          navigation.navigate(SCREEN_NAME.HOME);
        }, 1000);
      } else if (!done && !isFocused) {
        navigation.goBack();
      }
    }
    init();
  }, [done, firstTime]);

  const refWebView = useRef(null);
  const width = useWindowDimensions().width;
  const renderActivityIndicator = () => (
    <View style={styles.spinner}>
      <ActivityIndicator color={colors.lightGreen} size="large" />
    </View>
  );

  const renderScreenAgain = (text, again) => (
    <View style={styles.completeContainer}>
      <Text paragraph bold>
        {text}
      </Text>
      <View style={{ alignSelf: 'center' }}>
        <SingleButton
          label={again}
          icon="redo-alt"
          sizeIcon={width < 300 ? 10 : 20}
          style={styles.retryBtn}
          onPress={() => setDone(false)}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={firstTime ? styles.containerFistTime : styles.container} edges={['bottom', 'left', 'right']}>
      {done ? (
        renderScreenAgain(
          labels.surveyScreen.complete,
          labels.surveyScreen.completeAgain,
        )
      ) : (
        <WebView
          testID="survey-web-view"
          ref={refWebView}
          startInLoadingState={true}
          onError={(event)=> renderScreenAgain(
            labels.surveyScreen.error,
            labels.surveyScreen.again,
          )}
          renderLoading={renderActivityIndicator}
          source={{
            uri: 'https://docs.google.com/forms/d/e/1FAIpQLSctP2DQcUXM9YmhS2BUWOM4ycvcQsbWYBl-qHBn26D_5WtY_Q/viewform',
          }}
          onNavigationStateChange={(navState) => {
            if (navState.canGoBack) {
              refWebView.current.stopLoading();
              setDone(true);
              navigation.setParams({ firstTime: true });
            }
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default Survey;
