const HOTDOG_INDEX=934;
const invalidScores='The local model returned invalid scores.';

export function verdictFromScores(scores){
  if(scores?.length!==1000)throw Error(invalidScores);
  let other=0;
  for(let i=0;i<scores.length;i++){
    const score=scores[i];
    if(!Number.isFinite(score)||score<0||score>1)throw Error(invalidScores);
    if(i!==HOTDOG_INDEX)other=Math.max(other,score);
  }
  const hotdog=scores[HOTDOG_INDEX];
  if(hotdog===0&&other===0)throw Error(invalidScores);
  // Rankings are not calibrated probabilities. A positive requires a clear lead.
  const verdict=hotdog>=0.20&&hotdog>other*1.25?'HOTDOG':'NOT HOTDOG';
  return {verdict,message:`${verdict}. Checked on this device.`};
}
