import React from 'react'
import './Viewer.css'
import { emotionList } from '../util/constants'
import { getEmotionImage } from '../util/getEmotionImage'
const Viewer = ({ emotionId, content }) => {

    const emotionItem = emotionList.find(
        (item) => String(item.emotionId) == String(emotionId)
    )
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>음식 종류</h4>
                <div className={`emotion-img-wrapper img-${emotionId}`}>

                    <div className="meal-icon" role="img" aria-label={emotionItem.emotionName}>{getEmotionImage(emotionId)}</div>
                <div>
                    {emotionItem.emotionName}
                </div>
                </div>
            </section>
            <section className="content-section">
                <h4>오늘의 식사 기록</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer