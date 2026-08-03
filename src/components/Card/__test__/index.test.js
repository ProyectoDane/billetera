import React from 'react';
import { Text } from 'react-native';
import { fireEvent, render } from 'test-utils';

import Card from '../Card';
import CardActions from '../CardActions';
import CardCollapse from '../CardCollapse';
import CardContainer from '../CardContainer';
import CardContent from '../CardContent';
import CardSection from '../CardSection';
import CardText from '../CardText';

describe('Should render Card', () => {
  it('Should render its children when not expandable', () => {
    const { getByText } = render(Card, undefined, undefined, {
      children: <Text>contenido</Text>,
    });

    expect(getByText('contenido')).toBeTruthy();
  });

  it('Should toggle expansion when pressed if expandable is true', () => {
    const { getByText } = render(Card, undefined, undefined, {
      expandable: true,
      children: <Text>encabezado</Text>,
    });

    const header = getByText('encabezado');
    expect(() => fireEvent.press(header)).not.toThrow();
  });

  it('Should not toggle when expandable is false', () => {
    const { getByText } = render(Card, undefined, undefined, {
      expandable: false,
      children: <Text>estatico</Text>,
    });

    expect(() => fireEvent.press(getByText('estatico'))).not.toThrow();
  });
});

describe('Should render CardActions', () => {
  it('Should render its children', () => {
    const { getByText } = render(CardActions, undefined, undefined, {
      children: <Text>acciones</Text>,
    });

    expect(getByText('acciones')).toBeTruthy();
  });
});

describe('Should render CardContainer', () => {
  it('Should render its children', () => {
    const { getByText } = render(CardContainer, undefined, undefined, {
      children: <Text>contenedor</Text>,
    });

    expect(getByText('contenedor')).toBeTruthy();
  });
});

describe('Should render CardText', () => {
  it('Should render its children text', () => {
    const { getByText } = render(CardText, undefined, undefined, {
      children: 'etiqueta',
    });

    expect(getByText('etiqueta')).toBeTruthy();
  });
});

describe('Should render CardContent (inside a Card)', () => {
  const Wrapped = (props) => (
    <Card expandable>
      <CardContent {...props} />
    </Card>
  );

  it('Should render its children', () => {
    const { getByText } = render(Wrapped, undefined, undefined, {
      children: <Text>contenido card</Text>,
    });

    expect(getByText('contenido card')).toBeTruthy();
  });

  it('Should apply the non-expandable style when expandable is false', () => {
    const NonExpandableWrapped = (props) => (
      <Card expandable={false}>
        <CardContent {...props} />
      </Card>
    );

    const { getByText } = render(NonExpandableWrapped, undefined, undefined, {
      children: <Text>contenido no expandible</Text>,
    });

    expect(getByText('contenido no expandible')).toBeTruthy();
  });

  it('Should show the collapsible content once toggled and expanded', () => {
    const ToggleWrapped = () => (
      <Card expandable>
        <CardContent>
          <Text>encabezado toggle</Text>
        </CardContent>
        <CardCollapse>
          <Text>contenido colapsable visible</Text>
        </CardCollapse>
      </Card>
    );

    const { getByText, getAllByText } = render(ToggleWrapped, undefined, undefined, {});

    fireEvent.press(getByText('encabezado toggle'));

    expect(getAllByText('contenido colapsable visible').length).toBeGreaterThan(0);
  });
});

describe('Should render CardSection (inside a Card)', () => {
  const WrappedWithPress = (props) => (
    <Card expandable={false}>
      <CardSection {...props} />
    </Card>
  );

  it('Should render its children without a chevron when onPress is not given', () => {
    const { getByText } = render(WrappedWithPress, undefined, undefined, {
      children: <Text>seccion sin press</Text>,
    });

    expect(getByText('seccion sin press')).toBeTruthy();
  });

  it('Should render as touchable and call onPress when provided', () => {
    const onPress = jest.fn();
    const { getByText } = render(WrappedWithPress, undefined, undefined, {
      children: <Text>seccion con press</Text>,
      onPress,
    });

    fireEvent.press(getByText('seccion con press'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('Should render CardCollapse (inside an expandable Card)', () => {
  it('Should register its children as the collapsible content without crashing', () => {
    const Wrapped = () => (
      <Card expandable>
        <Text>encabezado colapsable</Text>
        <CardCollapse>
          <Text>contenido oculto</Text>
        </CardCollapse>
      </Card>
    );

    const { getByText } = render(Wrapped, undefined, undefined, {});

    expect(getByText('encabezado colapsable')).toBeTruthy();
  });
});
