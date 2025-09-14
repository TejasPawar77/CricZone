import React from 'react'

const CricketCard = ({ actualData }) => {
  const { name, nation, team, pos } = actualData;

  return (
    <div>
      <h1>{name}</h1>
      <p>{nation}</p>
      <p>{team}</p>
      <p>{pos}</p>
    </div>
  )
}

export default CricketCard