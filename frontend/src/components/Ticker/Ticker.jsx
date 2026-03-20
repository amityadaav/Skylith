import React from 'react'
import { tickerItems } from '../../data/data'
import './Ticker.css'
 
const Ticker = () => {
  const doubled = [...tickerItems, ...tickerItems]
 
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        {doubled.map((item, i) => (
          <React.Fragment key={i}>
            <span className="ticker__item">{item}</span>
            <span className="ticker__dot">◆</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
 
export default Ticker