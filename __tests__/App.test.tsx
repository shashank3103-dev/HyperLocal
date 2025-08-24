import 'react-native';
import React from 'react';
import App from '../App';
import renderer from 'react-test-renderer';

test('renders app', () => {
  const tree = renderer.create(<App />).toJSON();
  expect(tree).toBeTruthy();
});
