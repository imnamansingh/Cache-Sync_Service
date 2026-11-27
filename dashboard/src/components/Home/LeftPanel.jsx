import React from 'react'
import { useSelector } from 'react-redux'

function LeftPanel() {

    const redisData = useSelector((state) => state.redis.redisData)

    const redisKeysArray = (redisData && Object.keys(redisData))

  return (
    <div>

      {redisData ? <>
        {redisKeysArray.map((key) => {
          return <div key={key}>
            <text>{key}:{redisData.key}</text>
          </div>
        })}
      </> : <text>Redis State is empty</text>}
      
    </div>
  )
}

export default LeftPanel
