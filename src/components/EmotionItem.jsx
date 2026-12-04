import React from 'react'
import './EmotionItem.css'
import { getEmotionImage } from '../util/getEmotionImage'
const EmotionItem = ({emotionId,emotionName,isSelected, onClick}) => {
  return (
    <div 
    onClick={onClick}
    className={`EmotionItem ${isSelected? `item_on_${emotionId}`:""}`}>
        <div className="meal-icon" role="img" aria-label={emotionName}>{getEmotionImage(emotionId)}</div>
        <div>{emotionName}</div>
    </div>
  )
}

export default EmotionItem