import React from 'react';
import {registerRoot,Composition} from 'remotion';
import {Lesson,demo,duration} from './scenes.jsx';
function Root(){return <>{[['Short',1080,1920],['Wide',1920,1080]].map(([id,width,height])=><Composition key={id} id={id} component={Lesson} width={width} height={height} fps={30} durationInFrames={duration(demo)} defaultProps={demo} calculateMetadata={({props})=>({durationInFrames:duration(props)})}/>)}</>}
registerRoot(Root);
