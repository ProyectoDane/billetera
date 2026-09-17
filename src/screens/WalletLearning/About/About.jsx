import React from 'react';
import { Image, Linking, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import Text from '../../../components/Text';
import { ScrollView } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';

import daneLogo from '../../../../assets/dane_logo.png';
import tincLogo from '../../../../assets/tinc_logo.png';
import intiveLogo from '../../../../assets/intive_logo_blue.png';
import appJson from '../../../../app.json';

import { labels } from '../../../constants';
import { styles } from './styles';
import { MarkedList } from '@jsamr/react-native-li';
import { disc } from '@jsamr/counter-style/presets';
import { FontAwesome5 } from '@expo/vector-icons';
import TextUppercase from '../../../components/TextUppercase';

const MEMBERS = [
  { name: 'Leandro Favre', url: 'https://www.linkedin.com/in/leandro-f-7a06a8171/' },
  { name: 'Guido Wagner', url: 'https://www.linkedin.com/in/guidowagner/' },
  { name: 'Angeles Peña', url: 'https://www.linkedin.com/in/angeles-pe%C3%B1a/' },
  { name: 'Federico Rodriguez', url: 'https://www.linkedin.com/in/rodriguezfederico/' },
  { name: 'Gonzalo Sansone', url: 'https://www.linkedin.com/in/gonzalo-sansone-b440a3196/' },
  { name: 'Lucia Sauer', url: 'https://www.linkedin.com/in/lucia-julieta-sauer/' },
  { name: 'Juan Manuel Alvarez (dj)', url: 'https://www.linkedin.com/in/jmalvarez/' },
  { name: 'Alexis Sukierman', url: 'https://www.linkedin.com/in/zukierman/' },
];

const THANKS_TO = [
  { name: 'Graciela  Roldan Schuth', url: 'https://www.linkedin.com/in/graciela-roldan-schuth-a9a2a3114/' },
  { name: 'Elisa Nudman', url: 'https://www.linkedin.com/in/elisa-nudman-71527b13/' },
  { name: 'Maria Eugenia Villamagna', url: 'https://www.linkedin.com/in/eugenia-villamagna-b62bb022/' },
  { name: 'Bettina Schettini', url: 'https://www.linkedin.com/in/bettina-schettini-3840207' },
  { name: 'Ana Clara Razzetti', url: 'https://www.linkedin.com/in/anaclararazzetti/' },
];

const LinkedList = ({ people }) => (
  <MarkedList counterRenderer={disc}>
    {people.map((elem) => (
      <Text key={elem.url} style={styles.person} onPress={() => Linking.openURL(elem.url)}>
        {elem.name} <FontAwesome5 name="linkedin" brand />
      </Text>
    ))}
  </MarkedList>
);

const About = () => {
  const width = useWindowDimensions().width - 50;
  const logo = (img, height, url) => (
    <TouchableOpacity onPress={() => Linking.openURL(url)} style={styles.imageContainer}>
      <Image source={img} style={{ width, height }} resizeMode="contain" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <ScrollView>
        <View style={styles.container}>
          <TextUppercase bold style={styles.title}>{labels.aboutScreen.dane}</TextUppercase>
          {logo(daneLogo, width / 5, 'http://www.proyectodane.org/')}
          <Text paragraph style={styles.description}>{labels.aboutScreen.descripton}</Text>
          <View style={styles.hr} />
          <TextUppercase bold style={styles.title}>{labels.aboutScreen.coordination}</TextUppercase>
          {logo(tincLogo, width / 3, 'https://tinc.org.ar/')}
          <View style={styles.hr} />
          <TextUppercase bold style={styles.title}>{labels.aboutScreen.development}</TextUppercase>
          {logo(intiveLogo, width / 8, 'https://intive.com/')}
          <LinkedList people={MEMBERS} />
          <View style={styles.hr} />
          <TextUppercase bold style={styles.title}>{labels.aboutScreen.acknowledgment}</TextUppercase>
          <LinkedList people={THANKS_TO} />
          <View style={styles.hr} />
          <TextUppercase bold style={styles.title}>{labels.aboutScreen.license}</TextUppercase>
          <Text style={styles.link} onPress={() => Linking.openURL(labels.aboutScreen.licenseLink)}>
            {labels.aboutScreen.licenseLink}
          </Text>
          {appJson?.expo?.version ? (
            <Text style={styles.version}>{`${labels.aboutScreen.version} ${appJson.expo.version}`}</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default About;
