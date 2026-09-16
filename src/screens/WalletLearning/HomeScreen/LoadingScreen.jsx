import React, {useContext, useEffect, useRef} from 'react';
import {Text, View} from 'react-native';

import {AddRemoveContext} from '../AddRemove/AddRemoveContext';
import Layout from '../../../components/Layout';

import {SCREEN_NAME} from '../../../constants';
import {styles} from './styles';
import {surveyDone} from '../../../dataAccess/User';
import {changeCurrentUserAndReload} from '../../../utils/functions/loadUserToContext';

const LoadingScreen = ({ navigation, route }) => {
  const context = useContext(AddRemoveContext);
  const currentUserId = context.currentUser?.id;
  const alreadyRedirected = useRef(false);

  useEffect(() => {
    const isDone = async () => {
      if (alreadyRedirected.current) return;

      const done = await surveyDone(currentUserId);
      if (done) return;

      alreadyRedirected.current = true;
      navigation.navigate(SCREEN_NAME.INFORMATION_NAV, {
        screen: SCREEN_NAME.SURVEY,
        params: { firstTime: true },
      });
    };

    isDone();
  }, [currentUserId]);

  useEffect(() => {
    async function onFocus() {
      // await getMoney(context);
      console.log('focus! ');
      if (route.params?.switchUserId) {
        await changeCurrentUserAndReload(route.params.switchUserId, context);
      }

      navigation.navigate(SCREEN_NAME.HOME, {firstTime: true});

    }

    navigation.addListener('focus', onFocus);
    return () => {
      navigation.removeListener('focus', onFocus);
    };
  }, []);

  return (
    <Layout hideTextFooter>
      <View style={{ ...styles.titleContainer, height: '100%', padding: 30, marginTop: 30,
        flexDirection: 'column', justifyContent: 'flex-start' }}>
        <Text style={{...styles.titleText, alignSelf: 'center', fontWeight: 'bold'}}>CARGANDO TU BILLETERA VIRTUAL</Text>
        <Text style={{...styles.titleText, alignSelf: 'center', fontWeight: 'normal'}}>UN MOMENTO POR FAVOR...</Text>
      </View>
    </Layout>
  );
};

export default LoadingScreen;
