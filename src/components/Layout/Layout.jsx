import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

import {colors} from '../../constants';
import {styles as layoutStyles} from './styles';

const Layout = ({children, style = {}}) => {
    return (
        <SafeAreaView
            style={{...layoutStyles.container, ...style}}
            edges={['bottom', 'left', 'right']}>
            <StatusBar barStyle="dark-content"
                       backgroundColor={colors.white}/>
            {children}
        </SafeAreaView>
    );
};

export default Layout;
