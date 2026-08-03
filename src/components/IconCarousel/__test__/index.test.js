import { fireEvent, render } from 'test-utils';

import IconCarousel from '..';

describe('Should render IconCarousel', () => {
  it('Should render the given icon', () => {
    const { getByLabelText } = render(IconCarousel, undefined, undefined, {
      icon: 'gift',
    });

    expect(getByLabelText('Wish icon').props.name).toBe('gift');
  });

  it('Should use the default icon when none is provided', () => {
    const { getByLabelText } = render(IconCarousel, undefined, undefined, {});

    expect(getByLabelText('Wish icon').props.name).toBe('hand-holding-heart');
  });

  it('Should call onPrevStep when the previous button is pressed', () => {
    const onPrevStep = jest.fn();
    const { getByLabelText } = render(IconCarousel, undefined, undefined, { onPrevStep });

    fireEvent.press(getByLabelText('Previous icon'));
    expect(onPrevStep).toHaveBeenCalledTimes(1);
  });

  it('Should call onNextStep when the next button is pressed', () => {
    const onNextStep = jest.fn();
    const { getByLabelText } = render(IconCarousel, undefined, undefined, { onNextStep });

    fireEvent.press(getByLabelText('Next icon'));
    expect(onNextStep).toHaveBeenCalledTimes(1);
  });
});
