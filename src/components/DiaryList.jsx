import React, { useState } from 'react'
import './DiaryList.css'
import DiaryItem from './DiaryItem'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import { getStringDate } from '../util/getStringDate'
const DiaryList = ({ data }) => {
    const nav = useNavigate()
    const [sortType, setSortType] = useState('latest')
    const [search, setSearch] = useState('')

    const onChangeSearch = (e) => {
        setSearch(e.target.value)
    }

    const getSearchedData = () => {
        if (search.trim() === '') {
            return data
        }
        return data.filter((item) =>
            item.content.toLowerCase().includes(search.trim().toLowerCase()) ||
            getStringDate(new Date(item.createdDate)).includes(search.trim()) ||
            new Date(item.createdDate).toLocaleDateString('ko-KR').includes(search.trim())
        )
    }

    const onChangeSortType = (e) => {
        setSortType(e.target.value)
    }

    const getSortedData = () => {
        return getSearchedData().toSorted((a, b) => {
            if (sortType == 'oldest') {
                return Number(a.createdDate) - Number(b.createdDate)
            } else {
                return Number(b.createdDate) - Number(a.createdDate)

            }
        })
    }

    const sortData = getSortedData()
    return (
        <div className='DiaryList'>
            <div className="menu-bar">
                <select value={sortType} onChange={onChangeSortType}>
                    <option value="latest">최신순</option>
                    <option value="oldest">오래된순</option>
                </select>
                <Button text="새 식사 기록" type="POSITIVE" onClick={() => nav('/new')} />
            </div>
            <input type="text" className='search' placeholder='내용 또는 날짜 검색 (예: 2026. 12. 7.)' value={search} onChange={onChangeSearch} />
            <div className="list-wrapper">
                {sortData.map((item) => (

                    <DiaryItem key={item.id} {...item} />
                ))}

            </div>
        </div>
    )
}

export default DiaryList
