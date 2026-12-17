import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { Scene4Opposites } from './Scene4';

registerRoot(() => (
  <Composition id="Scene4" component={Scene4Opposites} durationInFrames={810} fps={30} width={1920} height={1080} />
));
